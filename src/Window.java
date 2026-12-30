package app.home.pocket.six;

import java.util.Calendar;

// One decision per local day. Explicit reminders may use the local fallback.
final class Window {
 static int date(Calendar t){return t.get(Calendar.YEAR)*1000+t.get(Calendar.DAY_OF_YEAR);}
 static boolean daytime(Calendar t){return t.get(Calendar.HOUR_OF_DAY)>=8&&t.get(Calendar.HOUR_OF_DAY)<20;}
 static boolean eligible(Calendar t,int lastAlert){return daytime(t)&&lastAlert!=date(t);}
 static boolean due(long now,long start,long end){return start<=now&&now<end;}
 static boolean request(String group,String previous,int attempt,int today){
  return !group.isEmpty()&&!group.equals(previous)&&attempt!=today;
 }
}
