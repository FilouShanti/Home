package app.home.pocket.six;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.*;
import android.provider.CalendarContract.Instances;
import android.security.keystore.*;
import android.speech.*;
import android.speech.tts.TextToSpeech;
import android.util.AtomicFile;
import android.view.*;
import android.webkit.*;
import android.widget.Toast;
import org.json.*;
import java.util.*;
import java.net.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.util.concurrent.*;
import javax.crypto.*;
import javax.crypto.spec.GCMParameterSpec;
import javax.net.ssl.HttpsURLConnection;
public class MainActivity extends Activity {
 static final String SITE="https://appassets.androidplatform.net/",ALIAS="home4vault";
 final ExecutorService pool=Executors.newFixedThreadPool(6);
 final ConcurrentMap<String,HttpsURLConnection> running=new ConcurrentHashMap<>();
 WebView web;
 volatile ServerSocket listener;
 volatile boolean gone;
 SecretKey vaultKey;
 ValueCallback<Uri[]> choose;
 volatile boolean showGuardian;
 String alertId,agendaId;
 String saveId,saveData,voiceId,calId,shared="";
 TextToSpeech tts; boolean ttsReady;
 private void tip(String s){runOnUiThread(()->Toast.makeText(this,s,Toast.LENGTH_LONG).show());}
 private void js(String s){runOnUiThread(()->{if(!gone&&web!=null)web.evaluateJavascript(s,null);});}
 private void finishJS(String id,String data,String err){
   if(id==null||gone)return;
   // Split long results and avoid exposing data to the external browser.
   String k=JSONObject.quote(id);
   for(int a=0;a<data.length();){
    int b=Math.min(a+120000,data.length());if(Character.isHighSurrogate(data.charAt(b-1))&&b<data.length())b--;
    js("window.part4("+k+","+JSONObject.quote(data.substring(a,b))+")");a=b;
   }
   js("window.done4("+k+","+JSONObject.quote(err)+")");
 }
 private void external(String url){
  Uri u=Uri.parse(url);if(!"https".equals(u.getScheme())||u.getHost()==null||u.getUserInfo()!=null)return;
  runOnUiThread(()->{try{startActivity(new Intent(Intent.ACTION_VIEW,u).addCategory(Intent.CATEGORY_BROWSABLE));}catch(Exception e){tip("Navigateur indisponible.");}});
 }
 private void acceptText(Intent x){
   if(WatchJob.OPEN.equals(x.getAction()))showGuardian=true;
   if(Intent.ACTION_SEND.equals(x.getAction())&&"text/plain".equals(x.getType())){
    String s=x.getStringExtra(Intent.EXTRA_TEXT);if(s!=null&&s.length()<=120000)shared=s;
   }
 }
 @Override protected void onNewIntent(Intent x){super.onNewIntent(x);acceptText(x);js("window.received4?.();window.openGuardian6?.()");}
 @Override public void onCreate(Bundle b){
  super.onCreate(b);acceptText(getIntent());getIntent().setAction(null);
  try{
   KeyStore ks=KeyStore.getInstance("AndroidKeyStore");ks.load(null);
   if(!ks.containsAlias(ALIAS)){
    KeyGenerator k=KeyGenerator.getInstance("AES","AndroidKeyStore");
    k.init(new KeyGenParameterSpec.Builder(ALIAS,KeyProperties.PURPOSE_ENCRYPT|KeyProperties.PURPOSE_DECRYPT).setKeySize(256).setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());k.generateKey();
   }
   vaultKey=(SecretKey)ks.getKey(ALIAS,null);
  }catch(Exception e){tip("Stockage sécurisé indisponible. Aucune modification.");finish();return;}
  web=new WebView(this);web.setBackgroundColor(0xfffafaf8);
  WebSettings w=web.getSettings();w.setJavaScriptEnabled(true);w.setDomStorageEnabled(true);w.setAllowFileAccess(false);w.setAllowContentAccess(false);w.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);w.setSaveFormData(false);w.setCacheMode(WebSettings.LOAD_NO_CACHE);
  android.webkit.CookieManager.getInstance().setAcceptCookie(false);
  web.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest q){if(q.isForMainFrame()&&q.hasGesture())external(q.getUrl().toString());return true;}
   @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest q){
    String u=q.getUrl().toString();
    if(u.startsWith(SITE)&&"GET".equals(q.getMethod())){
     String name=u.substring(SITE.length());
     if(name.matches("(index[.]html|[a-z0-9_-]+[.](js|txt|json|bin))"))try{
      String mime=name.endsWith(".html")?"text/html":name.endsWith(".js")?"application/javascript":name.endsWith(".json")?"application/json":name.endsWith(".bin")?"application/octet-stream":"text/plain";
      Map<String,String> headers=new HashMap<>();
      headers.put("Content-Security-Policy","default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; font-src data:; img-src data:; connect-src 'self'; frame-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'");
      headers.put("Cache-Control","no-store");headers.put("X-Content-Type-Options","nosniff");
      return new WebResourceResponse(mime,name.endsWith(".bin")?null:"utf-8",200,"OK",headers,getAssets().open(name));
     }catch(Exception ignore){}
    }
    return new WebResourceResponse("text/plain","utf-8",403,"Forbidden",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));
   }
  });
  web.setWebChromeClient(new WebChromeClient(){
   @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb,FileChooserParams pars){
    if(choose!=null)choose.onReceiveValue(null);choose=cb;
    try{startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*").addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_ALLOW_MULTIPLE,pars.getMode()==FileChooserParams.MODE_OPEN_MULTIPLE),12);}
    catch(Exception e){choose=null;cb.onReceiveValue(null);tip("Sélecteur indisponible.");}return true;
   }
  });
  web.addJavascriptInterface(new Host(),"HomeOS");
  setContentView(web);web.loadUrl(SITE+"index.html");
  tts=new TextToSpeech(this,s->{ttsReady=s==TextToSpeech.SUCCESS;});
 }
 @Override public void onBackPressed(){js("if(window.back4)window.back4();else HomeOS.minimize()");}
 @Override public void onDestroy(){gone=true;try{if(listener!=null)listener.close();}catch(Exception ignored){}for(HttpsURLConnection h:running.values())h.disconnect();pool.shutdownNow();if(tts!=null)tts.shutdown();if(web!=null){web.removeJavascriptInterface("HomeOS");web.destroy();web=null;}super.onDestroy();}
 public final class Host {
  @JavascriptInterface public String load(String k){return Vault.load(MainActivity.this,k);}
  @JavascriptInterface public boolean store(String k,String value){return Vault.store(MainActivity.this,k,value);}
  @JavascriptInterface public boolean reserveRefresh(String who){return WatchJob.acquire(who);}
  @JavascriptInterface public void releaseRefresh(String who){WatchJob.release(who);}
  @JavascriptInterface public String point(){return Vault.load(MainActivity.this,"notice62");}
  @JavascriptInterface public void clearPoint(){Vault.store(MainActivity.this,"notice62","");}
  @JavascriptInterface public boolean takeGuardian(){boolean x=showGuardian;showGuardian=false;return x;}
  @JavascriptInterface public boolean agendaOK(){return checkSelfPermission(android.Manifest.permission.READ_CALENDAR)==PackageManager.PERMISSION_GRANTED;}
  @JavascriptInterface public boolean alertsOK(){return WatchJob.enabled(MainActivity.this);}
  @JavascriptInterface public boolean watch(String data){return WatchJob.plan(MainActivity.this,data);}
  @JavascriptInterface public void minimize(){runOnUiThread(()->moveTaskToBack(true));}
  @JavascriptInterface public void open(String url){external(url);}
  @JavascriptInterface public String shared(){String tmp=shared;shared="";return tmp;}
  @JavascriptInterface public void read(String s){runOnUiThread(()->{if(!ttsReady){tip("Synthèse vocale indisponible.");return;}tts.stop();tts.setLanguage(Locale.FRANCE);for(int i=0;i<s.length();i+=3200)tts.speak(s.substring(i,Math.min(i+3200,s.length())),TextToSpeech.QUEUE_ADD,null,"home"+i);});}
  @JavascriptInterface public void richCopy(String plain,String html){
   runOnUiThread(()->{
    try{((ClipboardManager)getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newHtmlText("Home",plain,html));}
    catch(Exception e){tip("Copie impossible. Télécharge la réponse en Markdown.");}
   });
  }
  @JavascriptInterface public void copy(String s){runOnUiThread(()->((ClipboardManager)getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Home",s)));}
  @JavascriptInterface public void abort(String id){pool.execute(()->{HttpsURLConnection c=running.remove(id);if(c!=null)c.disconnect();});}
  @JavascriptInterface public void request(String id,String action,String data){
   pool.execute(()->{try{
    if("net".equals(action)){finishJS(id,Transport.send(id,new JSONObject(data),running,330000),"");return;}
    if("login".equals(action)){login(id,new JSONObject(data));return;}
    if("alerts".equals(action)){runOnUiThread(()->{
      if(Build.VERSION.SDK_INT>=33&&checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED){
       if(alertId!=null){finishJS(id,"","Une demande est déjà ouverte.");return;}
       alertId=id;requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS},41);
      }else finishJS(id,WatchJob.enabled(MainActivity.this)?"ok":"","");
    });return;}
    if("agendaPermission".equals(action)){runOnUiThread(()->{
     if(agendaOK()){finishJS(id,"ok","");return;}
     if(agendaId!=null||calId!=null){finishJS(id,"","Une autorisation est déjà demandée.");return;}
     agendaId=id;requestPermissions(new String[]{android.Manifest.permission.READ_CALENDAR},42);
    });return;}
    if("agenda6".equals(action)){finishJS(id,WatchJob.upcoming(MainActivity.this,System.currentTimeMillis()).toString(),"");return;}
    if("calendar".equals(action)){runOnUiThread(()->calendar(id));return;}
    if("pdf".equals(action)){finishJS(id,pdf(data),"");return;}
    if("voice".equals(action)){runOnUiThread(()->{
     voiceId=id;try{startActivityForResult(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,RecognizerIntent.LANGUAGE_MODEL_FREE_FORM).putExtra(RecognizerIntent.EXTRA_LANGUAGE,"fr-FR").putExtra(RecognizerIntent.EXTRA_PROMPT,"Dicter à Home"),13);}catch(Exception e){finishJS(id,"","Dictée indisponible. Utilise le micro du clavier.");}
    });return;}
    if("export".equals(action)){
     JSONObject o=new JSONObject(data);String name=o.getString("name").replaceAll("[^a-zA-Z0-9_. -]","_");
     String raw=o.getString("base64");
     runOnUiThread(()->{try{if(saveId!=null)throw new IOException();saveId=id;saveData=raw;startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/octet-stream").putExtra(Intent.EXTRA_TITLE,name),14);}catch(Exception e){saveId=null;saveData=null;finishJS(id,"","Enregistrement impossible.");}});return;
    }
    throw new IOException();
   }catch(SocketTimeoutException e){finishJS(id,"","Délai dépassé. Vérifie la consommation avant de recommencer.");}
   catch(Exception e){finishJS(id,"",action.equals("login")?"Connexion non aboutie. Vérifie le navigateur et recommence dans Home.":action.equals("pdf")?"Texte du PDF indisponible. Joins-le directement au fil.":"Connexion impossible. Vérifie le réseau et l’adresse du service.");}});
  }
 }
 private void login(String id,JSONObject p)throws Exception{
  String url=p.getString("url");Uri auth=Uri.parse(url);if(!url.startsWith("https://auth.openai.com/api/accounts/authorize?")||!auth.getQueryParameter("redirect_uri").equals("http://127.0.0.1:18787/auth/callback"))throw new IOException();
  String state=auth.getQueryParameter("state");ServerSocket ls=new ServerSocket();
  synchronized(this){if(listener!=null)listener.close();ls.setReuseAddress(true);ls.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"),18787),5);listener=ls;}
  try{
   external(url);long end=System.currentTimeMillis()+590000L;
   while(System.currentTimeMillis()<end){
    ls.setSoTimeout((int)Math.max(1,end-System.currentTimeMillis()));
    try(Socket sock=ls.accept()){
     sock.setSoTimeout(3500);
     BufferedReader r=new BufferedReader(new InputStreamReader(sock.getInputStream(),StandardCharsets.US_ASCII));
     String line=r.readLine();if(line==null||line.length()>16000||!line.startsWith("GET /auth/callback?"))continue;
     String path=line.split(" ")[1];boolean host=false;
     for(int i=0;i<80;i++){String l=r.readLine();if(l==null||l.isEmpty())break;if("host: 127.0.0.1:18787".equalsIgnoreCase(l.trim()))host=true;}
     Uri u=Uri.parse("http://127.0.0.1:18787"+path);if(!host||!state.equals(u.getQueryParameter("state")))continue;
     String page="<!doctype html><meta name=viewport content='width=device-width, initial-scale=1'><meta charset=utf-8><title>Home</title><body style='padding:12vh 7vw;font:18px system-ui;color:#192338'><b style='color:#2454e6'>~/ &nbsp; Home</b><h2>Retourne dans Home.</h2><p>Le navigateur a transmis la réponse. Rouvre Home avec son icône pour terminer la connexion.</p></body>";
     OutputStream out=sock.getOutputStream();out.write(("HTTP/1.1 200 OK\r\nCache-Control: no-store\r\nConnection: close\r\nReferrer-Policy: no-referrer\r\nContent-Type: text/html; charset=utf-8\r\nContent-Security-Policy: default-src 'none'; style-src 'unsafe-inline'\r\n\r\n"+page).getBytes(StandardCharsets.UTF_8));out.flush();
     finishJS(id,u.getEncodedQuery(),"");return;
    }catch(IOException ignored){}
   }throw new SocketTimeoutException();
  }finally{ls.close();}
 }
 private void calendar(String id){
  if(checkSelfPermission(android.Manifest.permission.READ_CALENDAR)!=PackageManager.PERMISSION_GRANTED){
   calId=id;requestPermissions(new String[]{android.Manifest.permission.READ_CALENDAR},40);return;
  }
  pool.execute(()->{
   try{
    long now=System.currentTimeMillis();JSONArray a=new JSONArray();
    Uri.Builder u=Instances.CONTENT_URI.buildUpon();ContentUris.appendId(u,now);ContentUris.appendId(u,now+14L*86400000L);
    try(Cursor c=getContentResolver().query(u.build(),new String[]{Instances.TITLE,Instances.BEGIN,Instances.END,Instances.EVENT_LOCATION,Instances.ALL_DAY},null,null,Instances.BEGIN+" ASC")){
     while(c!=null&&c.moveToNext()&&a.length()<120)a.put(new JSONObject().put("title",c.getString(0)).put("start",c.getLong(1)).put("end",c.getLong(2)).put("where",c.getString(3)).put("all",c.getInt(4)));
    }
    finishJS(id,a.toString(),"");
   }catch(Exception e){finishJS(id,"","Agenda indisponible.");}
  });
 }
 @Override public void onRequestPermissionsResult(int n,String[] p,int[] r){
  super.onRequestPermissionsResult(n,p,r);
  if(n==42){String k=agendaId;agendaId=null;finishJS(k,r.length>0&&r[0]==0?"ok":"","");return;}
  if(n==41){String k=alertId;alertId=null;finishJS(k,WatchJob.enabled(this)?"ok":"","");return;}
  if(n==40){if(r.length>0&&r[0]==0)calendar(calId);else finishJS(calId,"","Accès à l’agenda refusé.");}
 }
 private String pdf(String raw)throws Exception{
  if(Build.VERSION.SDK_INT<35)throw new IOException();
  File tmp=File.createTempFile("h4m",".pdf",getCacheDir());
  try{
   try(FileOutputStream out=new FileOutputStream(tmp)){out.write(android.util.Base64.decode(raw,android.util.Base64.DEFAULT));}
   try(android.graphics.pdf.PdfRenderer doc=new android.graphics.pdf.PdfRenderer(ParcelFileDescriptor.open(tmp,ParcelFileDescriptor.MODE_READ_ONLY))){
    tmp.delete();StringBuilder b=new StringBuilder();
    for(int i=0;i<Math.min(doc.getPageCount(),200)&&b.length()<700000;i++){
     try(android.graphics.pdf.PdfRenderer.Page page=doc.openPage(i)){
      StringBuilder t=new StringBuilder();for(android.graphics.pdf.content.PdfPageTextContent s:page.getTextContents())t.append(s.getText()).append(" ");
      if(t.length()>0)b.append("\nPage ").append(i+1).append("\n").append(t).append("\n");
     }
    }
    return b.toString();
   }
  }finally{tmp.delete();}
 }
 @Override protected void onActivityResult(int n,int result,Intent data){
  super.onActivityResult(n,result,data);boolean ok=result==RESULT_OK&&data!=null;
  if(n==12&&choose!=null){
   ArrayList<Uri> uris=new ArrayList<>();
   if(ok){ClipData items=data.getClipData();if(items!=null)for(int j=0;j<Math.min(items.getItemCount(),20);j++){Uri uri=items.getItemAt(j).getUri();if(uri!=null&&"content".equals(uri.getScheme()))uris.add(uri);}
    else if(data.getData()!=null&&"content".equals(data.getData().getScheme()))uris.add(data.getData());}
   choose.onReceiveValue(uris.isEmpty()?null:uris.toArray(new Uri[0]));choose=null;
  }
  if(n==13){ArrayList<String> a=ok?data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS):null;if(a!=null&&!a.isEmpty())finishJS(voiceId,a.get(0),"");else finishJS(voiceId,"","Dictée annulée.");}
  if(n==14&&saveId!=null){
   String id=saveId,raw=saveData;saveId=saveData=null;
   if(!ok||data.getData()==null||!"content".equals(data.getData().getScheme())){finishJS(id,"","Enregistrement annulé.");return;}
   pool.execute(()->{try{try(OutputStream s=getContentResolver().openOutputStream(data.getData(),"wt")){s.write(android.util.Base64.decode(raw,android.util.Base64.DEFAULT));}finishJS(id,"ok","");}catch(Exception e){finishJS(id,"","Écriture impossible.");}});
  }
 }
}
