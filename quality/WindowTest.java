package app.home.pocket.six;
import java.util.Calendar;
import java.util.TimeZone;
public class WindowTest {
 public static void main(String[] args){
  Calendar now=Calendar.getInstance(TimeZone.getTimeZone("Europe/Madrid"));
  now.set(2026,Calendar.DECEMBER,31,7,59,59);
  assert !Window.eligible(now,-1);
  now.add(Calendar.SECOND,1);
  int d=Window.date(now);
  assert Window.eligible(now,-1);
  assert !Window.eligible(now,d);
  assert !Window.request("a","a",-1,d);
  assert !Window.request("b","a",d,d);
  assert Window.request("b","a",d-1,d);
  assert !Window.due(3,4,10)&&Window.due(4,4,10)&&!Window.due(10,4,10);
  now.add(Calendar.HOUR_OF_DAY,12);
  assert !Window.eligible(now,-1);
  now.add(Calendar.HOUR_OF_DAY,12);
  assert Window.eligible(now,d);
  assert Window.request("b","a",d,Window.date(now));
  System.out.println("PASS quiet hours, deduplication, one per local day, new year");
 }
}
