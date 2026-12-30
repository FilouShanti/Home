package app.home.pocket.six;
import java.io.*;
import java.util.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import javax.net.ssl.HttpsURLConnection;
import java.util.concurrent.ConcurrentMap;
import org.json.*;
final class Transport {
 static String send(String id,JSONObject msg,ConcurrentMap<String,HttpsURLConnection> running,int timeout)throws Exception{
  URL url=new URL(msg.getString("url"));if(!url.getProtocol().equals("https")||url.getUserInfo()!=null||url.getHost().isEmpty())throw new IOException();
  HttpsURLConnection c=(HttpsURLConnection)url.openConnection();running.put(id,c);
  try{
   c.setConnectTimeout(20000);c.setReadTimeout(timeout);c.setInstanceFollowRedirects(false);c.setUseCaches(false);
   JSONObject h=msg.getJSONObject("headers");
   Iterator<String> keys=h.keys();while(keys.hasNext()){
    String key=keys.next(),value=h.getString(key);if(!key.matches("[A-Za-z0-9-]+")||value.indexOf('\r')>=0||value.indexOf('\n')>=0)throw new IOException();c.setRequestProperty(key,value);
   }
   if(msg.getString("method").equals("POST")){
    c.setRequestMethod("POST");c.setDoOutput(true);byte[] bytes=msg.getString("body").getBytes(StandardCharsets.UTF_8);c.setFixedLengthStreamingMode(bytes.length);
    try(OutputStream o=c.getOutputStream()){o.write(bytes);}
   }
   int status=c.getResponseCode();String type=c.getContentType();boolean sse=type!=null&&type.contains("text/event-stream");
   InputStream input=status>=400?c.getErrorStream():c.getInputStream();
   StringBuilder buf=new StringBuilder();if(input!=null)try(BufferedReader r=new BufferedReader(new InputStreamReader(input,StandardCharsets.UTF_8))){
    String line;while((line=r.readLine())!=null){
     if(!sse||line.startsWith("data:"))buf.append(line).append('\n');
     if(buf.length()>12500000)throw new IOException();
     if(sse&&line.startsWith("data:")&&(line.contains("\"response.completed\"")||line.contains("\"response.failed\"")||line.equals("data: [DONE]")))break;
    }
   }
   return status+"\n"+(sse?"event":"json")+"\n"+buf.toString();
  }finally{running.remove(id);c.disconnect();}
 }
}
