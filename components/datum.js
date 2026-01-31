


export const datum = () => 	
    {
		let jetzt = new Date(),
            
			h = jetzt.getHours(),
			m = jetzt.getMinutes(),			
			//m = fuehrendeNull(m);
			s = fuehrendeNull(jetzt.getSeconds());

		let tag = jetzt.getDate(),
       		tagZahl = jetzt.getDay(),
			thisYear = jetzt.getFullYear(),
        	wochentag = ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag' ],
        	monatZahl = jetzt.getMonth(),
 			monat = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September',    
                'Oktober','November','Dezember'],text;			

			var hneu = fuehrendeNull(h);
            var mneu = fuehrendeNull(m);
            var sneu = fuehrendeNull(s);
			var acttime = hneu + ':' + m ;
	    	text = wochentag[tagZahl]	+ ', ' + tag + '. ' + monat[monatZahl] + ' ' + thisYear + '  ' + acttime ;

			return text;	  
	}



function fuehrendeNull(zahl)
  {
	zahl = (zahl < 10 ? '0' : '') + zahl;
	return zahl;
  }