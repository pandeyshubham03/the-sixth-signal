const worlds=[
['Glasswake','Open sea','A sinking ferry broadcasts your missing father’s voice. Follow a second signal beneath the waves.'],
['Skyreach','Mountains','Race for a year of free cable rides. A rival has reached the summit before the race even starts.'],
['Sunvault','Desert','Turn a failing market stall into a thriving business. When water runs short, who gets to own the spring?'],
['Verdant','Dense forest','A bird thought extinct sings your name. Track the call through the canopy before the loggers arrive.'],
['Frostline','Winter','Midnight keeps repeating on a polar train. A violinist remembers every loop. Can you bring back dawn?']
]
const region=Number(new URLSearchParams(location.search).get('world'))||0
const W=worlds[region]||worlds[0],land=W!==worlds[0],suffix=land?'-v9-'+W[0]:''
if(location.pathname.includes('play'))document.title=W[0]+' • The Sixth Signal'
