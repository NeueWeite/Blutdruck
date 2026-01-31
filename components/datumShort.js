export const datumShortDate = () => 	
    {
		let jetzt = new Date()           

			//console.log( fuehrendeNull(jetzt.getDate()) + fuehrendeNull(jetzt.getMonth()) + jetzt.getFullYear() );

			const textShortDate = fuehrendeNull(jetzt.getDate()) + "." + fuehrendeNull(jetzt.getMonth()+1) + "." + jetzt.getFullYear(); 
					
			//console.log("Jetzt-->" +jetzt.getMonth());
			return textShortDate;	
	}
export const datumShortTime = () => 	
    {
		let jetzt = new Date(),
            
			h = jetzt.getHours(),
			m = jetzt.getMinutes(),			
			//m = fuehrendeNull(m);
			s = fuehrendeNull(jetzt.getSeconds());

			//console.log( fuehrendeNull(h)+fuehrendeNull(m)+ fuehrendeNull(s) );

			const textShortTime = fuehrendeNull(h)+":"+fuehrendeNull(m);
			return textShortTime;	
	}


function fuehrendeNull(zahl)
  {
	zahl = (zahl < 10 ? '0' : '') + zahl;
	return zahl;
  }