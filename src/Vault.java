package app.home.pocket.six;
import android.content.Context;
import android.util.AtomicFile;
import java.io.*;
import java.security.KeyStore;
import javax.crypto.*;
import javax.crypto.spec.GCMParameterSpec;
import java.nio.charset.StandardCharsets;
final class Vault {
 private static SecretKey cached;
 private static SecretKey key() throws Exception {
  if(cached==null){
   KeyStore store=KeyStore.getInstance("AndroidKeyStore");store.load(null);
   cached=(SecretKey)store.getKey(MainActivity.ALIAS,null);
  }
  return cached;
 }
 static AtomicFile storage(Context context,String k){
  if(!k.matches("(accounts|workspace|plan62|notice62|doc_[a-z0-9]{1,60})"))throw new IllegalArgumentException();
  return new AtomicFile(new File(context.getNoBackupFilesDir(),k+".box"));
 }

  static synchronized String load(Context context,String k){
   try{
    AtomicFile f=storage(context,k);if(!f.getBaseFile().exists()&&!new File(f.getBaseFile()+".bak").exists())return "";
    byte[] b=f.readFully();
    Cipher c=Cipher.getInstance("AES/GCM/NoPadding");c.init(Cipher.DECRYPT_MODE,key(),new GCMParameterSpec(128,b,0,12));c.updateAAD(k.getBytes(StandardCharsets.UTF_8));
    return new String(c.doFinal(b,12,b.length-12),StandardCharsets.UTF_8);
   }catch(Exception e){return "!";}
  }
  static synchronized boolean store(Context context,String k,String s){
   try{
    AtomicFile f=storage(context,k);
    if(!k.equals("accounts")&&!k.equals("workspace")&&s.isEmpty()){f.delete();return true;}
    Cipher c=Cipher.getInstance("AES/GCM/NoPadding");c.init(Cipher.ENCRYPT_MODE,key());c.updateAAD(k.getBytes(StandardCharsets.UTF_8));
    byte[] d=c.doFinal(s.getBytes(StandardCharsets.UTF_8)); if(c.getIV().length!=12)return false;
    FileOutputStream o=f.startWrite();
    try{o.write(c.getIV());o.write(d);f.finishWrite(o);return true;}catch(Exception e){f.failWrite(o);return false;}
   }catch(Exception e){return false;}
  }
}
