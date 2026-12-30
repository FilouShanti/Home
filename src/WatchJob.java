package app.home.pocket.six;

import android.app.*;
import static app.home.pocket.six.Window.*;
import android.app.job.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.CalendarContract.*;
import org.json.*;
import java.util.*;

import java.io.*;
import java.util.concurrent.*;
import java.nio.charset.StandardCharsets;
import javax.net.ssl.HttpsURLConnection;
import android.webkit.*;
import android.os.Handler;
import android.os.Looper;

/** JobScheduler owns the timer. The limited inference view is created only
 * after explicit opt-in, for new, due events during the day. */
public final class WatchJob extends JobService {
 static final String OPEN="app.home.pocket.six.WATCH", CHANNEL="angel6";
 static final int NOTICE=615, JOB=616;
 static final long DAY=86400000L;
 static SharedPreferences prefs(Context c){return c.getSharedPreferences("guardian6",MODE_PRIVATE);}
 static boolean enabled(Context c){
  NotificationManager nm=c.getSystemService(NotificationManager.class);
  if(nm==null||!nm.areNotificationsEnabled())return false;
  NotificationChannel ch=nm.getNotificationChannel(CHANNEL);
  return (ch==null||ch.getImportance()!=NotificationManager.IMPORTANCE_NONE)&&
   (Build.VERSION.SDK_INT<33||c.checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)==PackageManager.PERMISSION_GRANTED);
 }
 private static String owner="";
 private static long lockTime;
 static synchronized boolean acquire(String id){
  long now=android.os.SystemClock.elapsedRealtime();
  if(!owner.isEmpty()&&now-lockTime<45000)return false;
  lockTime=now;owner=id;return true;
 }
 static synchronized void release(String id){if(id.equals(owner))owner="";}
 private static volatile int generation;
 static synchronized boolean plan(Context c,String raw){
  JobScheduler js=c.getSystemService(JobScheduler.class);
  NotificationManager nm=c.getSystemService(NotificationManager.class);
  try{
   prefs(c).edit().remove("plan").apply();
   if(raw.isEmpty()||!enabled(c)){
    generation++;Vault.store(c,"plan62","");Vault.store(c,"notice62","");
    js.cancel(JOB);nm.cancel(NOTICE);return raw.isEmpty();
   }
   if(raw.length()>220000)throw new IOException();
   JSONObject o=new JSONObject(raw);o.getJSONArray("pending");o.getJSONArray("skip");
   if(o.optBoolean("read"))nm.cancel(NOTICE);
   o.remove("read");
   String data=o.toString(),old=Vault.load(c,"plan62");
   if(!data.equals(old)){
    generation++;
    if(!Vault.store(c,"plan62",data))throw new IOException();
    if(!o.has("auto"))Vault.store(c,"notice62","");
    if(!old.isEmpty()&&!old.equals("!"))nm.cancel(NOTICE);
   }
   JobInfo existed=js.getPendingJob(JOB);
   if(existed!=null&&existed.getIntervalMillis()==30*60000L)return true;
   JobInfo info=new JobInfo.Builder(JOB,new ComponentName(c,WatchJob.class))
     .setPeriodic(30*60000L,15*60000L).setPersisted(true).build();
   return js.schedule(info)==JobScheduler.RESULT_SUCCESS;
  }catch(Exception e){generation++;Vault.store(c,"plan62","");js.cancel(JOB);return false;}
 }
 static JSONArray upcoming(Context c,long now)throws Exception{
  if(c.checkSelfPermission(android.Manifest.permission.READ_CALENDAR)!=PackageManager.PERMISSION_GRANTED)throw new SecurityException();
  Uri.Builder b=Instances.CONTENT_URI.buildUpon();ContentUris.appendId(b,now);ContentUris.appendId(b,now+DAY);
  JSONArray out=new JSONArray();
  String[] fields={Instances.EVENT_ID,Instances.BEGIN,Instances.END,Instances.TITLE,Instances.ALL_DAY,Instances.STATUS,Instances.SELF_ATTENDEE_STATUS,Instances.VISIBLE};
  try(Cursor cur=c.getContentResolver().query(b.build(),fields,null,null,Instances.BEGIN+" ASC")){
   while(cur!=null && cur.moveToNext() && out.length()<120){
    long at=cur.getLong(1);
    if(at<now||at>=now+DAY||cur.getInt(4)!=0||cur.getInt(5)==Events.STATUS_CANCELED||
     cur.getInt(6)==Attendees.ATTENDEE_STATUS_DECLINED||cur.getInt(7)==0)continue;
    out.put(new JSONObject().put("key","e"+cur.getLong(0)+"t"+at).put("at",at)
      .put("title",cur.isNull(3)?"Rendez-vous":cur.getString(3)));
   }
  }
  return out;
 }
 private volatile Session active;
 private final Handler ui=new Handler(Looper.getMainLooper());
 @Override public boolean onStartJob(JobParameters p){
  if(active!=null)active.close(false);
  Session task=new Session(p);active=task;
  task.io.execute(()->{try{task.start();}catch(Exception e){task.finish();}});
  ui.postDelayed(task.timeout,220000);return true;
 }
 @Override public boolean onStopJob(JobParameters p){Session x=active;if(x!=null)x.close(false);return false;}
 @Override public void onDestroy(){Session x=active;if(x!=null)x.close(false);super.onDestroy();}
 private static String digest(String s)throws Exception{
  return android.util.Base64.encodeToString(java.security.MessageDigest.getInstance("SHA-256").digest(s.getBytes(StandardCharsets.UTF_8)),android.util.Base64.NO_WRAP);
 }
 private final class Session {
  final JobParameters job;
  final int rev=generation;
  final ExecutorService io=Executors.newFixedThreadPool(3);
  final ConcurrentMap<String,HttpsURLConnection> running=new ConcurrentHashMap<>();
  final SharedPreferences sp=prefs(WatchJob.this);
  final Runnable timeout=()->close(true);
  final Context ctx=WatchJob.this;
  int today;
  WebView view;
  JSONObject plan;
  JSONArray team;
  String packet,kind;
  volatile String lock="";
  final JSONArray keys=new JSONArray(),items=new JSONArray();
  boolean force;
  volatile boolean closed=false;
  Session(JobParameters p){job=p;}
  boolean valid(){return !closed&&active==this&&rev==generation&&enabled(ctx);}
  void finish(){ui.post(()->close(true));}
  void close(boolean done){
   if(closed)return;
   closed=true;ui.removeCallbacks(timeout);if(active==this)active=null;
   if(view!=null){view.removeJavascriptInterface("HomeOS");view.destroy();view=null;}
   for(HttpsURLConnection c:running.values())c.disconnect();
   if(!lock.isEmpty())release(lock);
   io.shutdownNow();if(done)jobFinished(job,false);
  }
  void start()throws Exception{
   Calendar t=Calendar.getInstance();today=date(t);
   if(!valid()||!eligible(t,sp.getInt("last",-1))){finish();return;}
   long now=t.getTimeInMillis();
   String data=Vault.load(ctx,"plan62");
   if(data.isEmpty()||data.equals("!")){finish();return;}
   plan=new JSONObject(data);
   JSONObject auto=plan.optJSONObject("auto");
   team=auto==null?null:auto.optJSONArray("team");
   boolean due=false;
   JSONArray pending=plan.getJSONArray("pending");
   for(int i=0;i<pending.length();i++){
    JSONArray pair=pending.getJSONArray(i);
    if(Window.due(now,pair.getLong(0),pair.getLong(1))){due=true;break;}
   }
   if(auto!=null){
    JSONArray rows=auto.getJSONArray("rows");
    for(int i=0;i<rows.length()&&items.length()<8;i++){
     JSONObject x=rows.getJSONObject(i);
     if(x.getLong("begin")>now||x.getLong("end")<=now)continue;
     items.put(x.getString("text"));keys.put(x.getString("key"));
     if("reminder".equals(x.optString("kind")))force=true;
    }
   }
   if(plan.optBoolean("agenda")&&ctx.checkSelfPermission(android.Manifest.permission.READ_CALENDAR)==PackageManager.PERMISSION_GRANTED){
    Set<String> skip=new HashSet<>();JSONArray a=plan.getJSONArray("skip");
    for(int i=0;i<a.length();i++)skip.add(a.getString(i));
    JSONArray events=upcoming(ctx,now);
    for(int i=0;i<events.length();i++){
     JSONObject e=events.getJSONObject(i);String k=e.getString("key");if(skip.contains(k))continue;
     due=true;
     if(auto!=null&&items.length()<8){
      String label=e.getString("title");if(label.length()>160)label=label.substring(0,160);
      items.put("Agenda · "+android.text.format.DateFormat.format("dd/MM/yyyy HH:mm",e.getLong("at"))+" · "+label);
      keys.put(k);
     }
    }
   }
   if(!due||!valid()){
    if(!due&&valid())sp.edit().remove("done").apply();
    finish();return;
   }
   if(team==null||items.length()==0){
    post(null);finish();return;
   }
   kind=digest(keys.toString()+items.toString()+team.toString());
   if(!Window.request(kind,sp.getString("done",""),sp.getInt("attempt",-1),today)){finish();return;}
   android.net.ConnectivityManager cm=getSystemService(android.net.ConnectivityManager.class);
   if(cm==null||cm.getActiveNetwork()==null){if(force)post(null);finish();return;}
   packet=new JSONObject().put("now",android.text.format.DateFormat.format("dd/MM/yyyy HH:mm",now).toString())
    .put("team",team).put("items",items).toString();
   String accountSnapshot=Vault.load(ctx,"accounts");
   if(accountSnapshot.isEmpty()||accountSnapshot.equals("!")){post(null);finish();return;}
   synchronized(WatchJob.class){
    if(!valid()||!sp.edit().putInt("attempt",today).commit()){finish();return;}
   }
   ui.post(this::open);
  }
  private void open(){
   if(!valid()){finish();return;}
   try{
    view=new WebView(ctx);WebSettings s=view.getSettings();s.setJavaScriptEnabled(true);
    s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setCacheMode(WebSettings.LOAD_NO_CACHE);
    view.setWebViewClient(new WebViewClient(){
     @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest r){return true;}
     @Override public WebResourceResponse shouldInterceptRequest(WebView w,WebResourceRequest r){
      String u=r.getUrl().toString();
      if(valid()&&"GET".equals(r.getMethod()))for(String n:new String[]{"bridge.js","pulse.js"}){
       if(u.equals(MainActivity.SITE+n))try{
        return new WebResourceResponse("application/javascript","utf-8",getAssets().open(n));
       }catch(IOException ignored){}
      }
      return new WebResourceResponse("text/plain","utf-8",new ByteArrayInputStream(new byte[0]));
     }
    });
    view.addJavascriptInterface(new Worker(),"HomeOS");
    view.loadDataWithBaseURL(MainActivity.SITE,"<!doctype html><meta charset=utf-8><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'self'; base-uri 'none'\"><script src='/bridge.js'></script><script src='/pulse.js'></script>","text/html","UTF-8",null);
   }catch(Exception e){finish();}
  }
  void deliver(String id,String data,String err){
   ui.post(()->{
    if(!valid()||view==null)return;
    String js="window.part4("+JSONObject.quote(id)+","+JSONObject.quote(data)+");window.done4("+JSONObject.quote(id)+","+JSONObject.quote(err)+")";
    view.evaluateJavascript(js,null);
   });
  }
  public final class Worker {
   @JavascriptInterface public String packet(){return valid()?packet:"{}";}
   @JavascriptInterface public boolean reserveRefresh(String who){
    if(!valid()||!acquire(who))return false;
    lock=who;return true;
   }
   @JavascriptInterface public void releaseRefresh(String who){release(who);lock="";}
   @JavascriptInterface public String load(String k){
    if(!valid()||!"accounts".equals(k))return "!";
    try{
     JSONObject a=new JSONObject(Vault.load(ctx,k)),subset=new JSONObject();
     JSONArray users=new JSONArray();
     for(int i=0;i<team.length();i++){
      JSONObject x=team.getJSONObject(i);String m=x.getString("m"),binding=x.getString("binding");
      if("gpt".equals(m)){
       if(!binding.equals(a.getString("active")))return "!";
       JSONArray all=a.getJSONArray("users");
       for(int j=0;j<all.length();j++)if(binding.equals(all.getJSONObject(j).getString("cid")))users.put(all.getJSONObject(j));
      }else{
       JSONObject entry=a.getJSONObject("keys").getJSONObject(m);
       if(!binding.equals(entry.getString("binding")))return "!";
       subset.put(m,entry);
      }
     }
     return new JSONObject().put("users",users).put("active",a.opt("active")).put("keys",subset).toString();
    }catch(Exception e){return "!";}
   }
   @JavascriptInterface public boolean store(String k,String raw){
    if(!valid()||!"accounts".equals(k)||lock.isEmpty())return false;
    synchronized(Vault.class){
     try{
      JSONObject updated=new JSONObject(raw).getJSONArray("users").getJSONObject(0);
      JSONObject current=new JSONObject(Vault.load(ctx,k));JSONArray users=current.getJSONArray("users");
      for(int i=0;i<users.length();i++){
       JSONObject user=users.getJSONObject(i);
       if(user.getString("cid").equals(current.getString("active"))&&user.getString("cid").equals(updated.getString("cid"))&&user.getString("sub").equals(updated.getString("sub"))&&user.has("access")){
        if(user.optLong("expires")>updated.optLong("expires"))return false;
        users.put(i,updated);return Vault.store(ctx,k,current.toString());
       }
      }
     }catch(Exception ignored){}
     return false;
    }
   }
   @JavascriptInterface public void abort(String id){HttpsURLConnection c=running.remove(id);if(c!=null)c.disconnect();}
   @JavascriptInterface public void request(String id,String action,String body){
    if(!valid())return;
    io.execute(()->{
     try{
      if(!"net".equals(action)||!valid()||"!".equals(load("accounts")))throw new IOException();
      JSONObject req=new JSONObject(body);
      if(!"POST".equals(req.getString("method")))throw new IOException();
      if(plan.optBoolean("agenda")&&ctx.checkSelfPermission(android.Manifest.permission.READ_CALENDAR)!=PackageManager.PERMISSION_GRANTED)
       for(int i=0;i<keys.length();i++)if(keys.getString(i).startsWith("e"))throw new IOException();
      String answer=Transport.send(id,req,running,75000);
      if(answer.length()>850000)throw new IOException();
      deliver(id,answer,"");
     }catch(Exception e){deliver(id,"","Connexion indisponible.");}
    });
   }
   @JavascriptInterface public void complete(String raw){
    if(!valid())return;
    io.execute(()->{
     try{
      JSONObject result=new JSONObject(raw);
      if(!valid())return;
      if(result.optBoolean("silent")&&!force){sp.edit().putString("done",kind).apply();return;}
      if(result.has("lead"))sp.edit().putString("done",kind).apply();
      post(result.optBoolean("silent")?null:result);
     }catch(Exception ignored){}finally{finish();}
    });
   }
  }
  void post(JSONObject result)throws Exception{
   synchronized(WatchJob.class){
    Calendar t=Calendar.getInstance();
    if(!valid()||date(t)!=today||!daytime(t)||sp.getInt("last",-1)==today)return;
    if(plan.optBoolean("agenda")&&ctx.checkSelfPermission(android.Manifest.permission.READ_CALENDAR)!=PackageManager.PERMISSION_GRANTED)
     for(int i=0;i<keys.length();i++)if(keys.getString(i).startsWith("e"))return;
    String text="Un point mérite ton attention dans Home.";
    if(result!=null){
     if(result.has("lead"))text=result.optBoolean("disputed")?"Un point à vérifier avec tes IA.":result.getJSONObject("lead").getString("text");
     else text="Un sujet à revoir. La synthèse a échoué.";
     result.put("keys",keys).put("at",System.currentTimeMillis()).put("team",team);
     if(!Vault.store(ctx,"notice62",result.toString()))return;
    }
    NotificationManager nm=getSystemService(NotificationManager.class);
    NotificationChannel ch=new NotificationChannel(CHANNEL,"Ange gardien",NotificationManager.IMPORTANCE_LOW);
    ch.setDescription("Au plus un point discret par jour.");ch.setShowBadge(false);nm.createNotificationChannel(ch);
    PendingIntent open=PendingIntent.getActivity(ctx,0,new Intent(ctx,MainActivity.class).setAction(OPEN)
     .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP),PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
    int icon=getResources().getIdentifier("notice","drawable",getPackageName());
    Notification n=new Notification.Builder(ctx,CHANNEL).setSmallIcon(icon).setContentTitle("Ange gardien")
     .setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text)).setVisibility(Notification.VISIBILITY_SECRET)
     .setAutoCancel(true).setOnlyAlertOnce(true).setContentIntent(open).setTimeoutAfter(8*3600000L).build();
    nm.notify(NOTICE,n);sp.edit().putInt("last",today).apply();
   }
  }
 }
}
