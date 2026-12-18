// s: seed, n: name, f: flag. The 2026 list is a pre-qualification prediction.
export const TEAMS_2026 = [
  {s:1,n:"Argentina",f:"🇦🇷"},{s:2,n:"France",f:"🇫🇷"},{s:3,n:"England",f:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
  {s:4,n:"Brazil",f:"🇧🇷"},{s:5,n:"Spain",f:"🇪🇸"},{s:6,n:"Germany",f:"🇩🇪"},
  {s:7,n:"Portugal",f:"🇵🇹"},{s:8,n:"Netherlands",f:"🇳🇱"},{s:9,n:"Belgium",f:"🇧🇪"},
  {s:10,n:"Croatia",f:"🇭🇷"},{s:11,n:"Morocco",f:"🇲🇦"},{s:12,n:"Uruguay",f:"🇺🇾"},
  {s:13,n:"USA",f:"🇺🇸"},{s:14,n:"Mexico",f:"🇲🇽"},{s:15,n:"Canada",f:"🇨🇦"},
  {s:16,n:"Japan",f:"🇯🇵"},{s:17,n:"South Korea",f:"🇰🇷"},{s:18,n:"Senegal",f:"🇸🇳"},
  {s:19,n:"Denmark",f:"🇩🇰"},{s:20,n:"Switzerland",f:"🇨🇭"},{s:21,n:"Colombia",f:"🇨🇴"},
  {s:22,n:"Ecuador",f:"🇪🇨"},{s:23,n:"Austria",f:"🇦🇹"},{s:24,n:"Turkey",f:"🇹🇷"},
  {s:25,n:"Australia",f:"🇦🇺"},{s:26,n:"Iran",f:"🇮🇷"},{s:27,n:"Saudi Arabia",f:"🇸🇦"},
  {s:28,n:"Egypt",f:"🇪🇬"},{s:29,n:"Serbia",f:"🇷🇸"},{s:30,n:"Poland",f:"🇵🇱"},
  {s:31,n:"Hungary",f:"🇭🇺"},{s:32,n:"Ukraine",f:"🇺🇦"},{s:33,n:"Nigeria",f:"🇳🇬"},
  {s:34,n:"Ivory Coast",f:"🇨🇮"},{s:35,n:"Cameroon",f:"🇨🇲"},{s:36,n:"Ghana",f:"🇬🇭"},
  {s:37,n:"Chile",f:"🇨🇱"},{s:38,n:"Paraguay",f:"🇵🇾"},{s:39,n:"Venezuela",f:"🇻🇪"},
  {s:40,n:"Peru",f:"🇵🇪"},{s:41,n:"Bolivia",f:"🇧🇴"},{s:42,n:"Slovakia",f:"🇸🇰"},
  {s:43,n:"Czech Republic",f:"🇨🇿"},{s:44,n:"Scotland",f:"🏴󠁧󠁢󠁳󠁣󠁴󠁿"},{s:45,n:"Algeria",f:"🇩🇿"},
  {s:46,n:"Mali",f:"🇲🇱"},{s:47,n:"Panama",f:"🇵🇦"},{s:48,n:"New Zealand",f:"🇳🇿"},
]

export const TEAMS_2022 = [
  {s:1,n:"Argentina",f:"🇦🇷"},{s:2,n:"France",f:"🇫🇷"},{s:3,n:"England",f:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
  {s:4,n:"Brazil",f:"🇧🇷"},{s:5,n:"Spain",f:"🇪🇸"},{s:6,n:"Germany",f:"🇩🇪"},
  {s:7,n:"Portugal",f:"🇵🇹"},{s:8,n:"Netherlands",f:"🇳🇱"},{s:9,n:"Belgium",f:"🇧🇪"},
  {s:10,n:"Croatia",f:"🇭🇷"},{s:11,n:"Morocco",f:"🇲🇦"},{s:12,n:"Uruguay",f:"🇺🇾"},
  {s:13,n:"USA",f:"🇺🇸"},{s:14,n:"Mexico",f:"🇲🇽"},{s:15,n:"Denmark",f:"🇩🇰"},
  {s:16,n:"Japan",f:"🇯🇵"},{s:17,n:"South Korea",f:"🇰🇷"},{s:18,n:"Senegal",f:"🇸🇳"},
  {s:19,n:"Poland",f:"🇵🇱"},{s:20,n:"Switzerland",f:"🇨🇭"},{s:21,n:"Australia",f:"🇦🇺"},
  {s:22,n:"Ecuador",f:"🇪🇨"},{s:23,n:"Tunisia",f:"🇹🇳"},{s:24,n:"Canada",f:"🇨🇦"},
  {s:25,n:"Iran",f:"🇮🇷"},{s:26,n:"Saudi Arabia",f:"🇸🇦"},{s:27,n:"Ghana",f:"🇬🇭"},
  {s:28,n:"Serbia",f:"🇷🇸"},{s:29,n:"Costa Rica",f:"🇨🇷"},{s:30,n:"Cameroon",f:"🇨🇲"},
  {s:31,n:"Qatar",f:"🇶🇦"},{s:32,n:"Wales",f:"🏴󠁧󠁢󠁷󠁬󠁳󠁿"},
]

export const POTS_2026 = [
  {label:"Pot 1: Favourites",    color:"#1a6b3a", range:[1,12]},
  {label:"Pot 2: Strong Nations",color:"#1a3a6b", range:[13,24]},
  {label:"Pot 3: Dark Horses",   color:"#c8960a", range:[25,36]},
  {label:"Pot 4: Underdogs",     color:"#c0392b", range:[37,48]},
]

export const POTS_2022 = [
  {label:"Pot 1: Favourites",    color:"#1a6b3a", range:[1,8]},
  {label:"Pot 2: Strong Nations",color:"#1a3a6b", range:[9,16]},
  {label:"Pot 3: Dark Horses",   color:"#c8960a", range:[17,24]},
  {label:"Pot 4: Underdogs",     color:"#c0392b", range:[25,32]},
]

export const GROUP_LETTERS: Record<string, string> = {
  'Qatar': 'A', 'Ecuador': 'A', 'Senegal': 'A', 'Netherlands': 'A',
  'England': 'B', 'Iran': 'B', 'USA': 'B', 'Wales': 'B',
  'Argentina': 'C', 'Saudi Arabia': 'C', 'Mexico': 'C', 'Poland': 'C',
  'France': 'D', 'Australia': 'D', 'Denmark': 'D', 'Tunisia': 'D',
  'Spain': 'E', 'Costa Rica': 'E', 'Germany': 'E', 'Japan': 'E',
  'Belgium': 'F', 'Canada': 'F', 'Morocco': 'F', 'Croatia': 'F',
  'Brazil': 'G', 'Serbia': 'G', 'Switzerland': 'G', 'Cameroon': 'G',
  'Portugal': 'H', 'Ghana': 'H', 'Uruguay': 'H', 'South Korea': 'H',
}

const API_NAMES: Record<string, string> = {
  'Korea Republic': 'South Korea',
  'IR Iran': 'Iran',
  "Côte d'Ivoire": 'Ivory Coast',
}

export function mapTeamName(apiName: string): string {
  return API_NAMES[apiName] ?? apiName
}

export function flagFor(name: string): string {
  return [...TEAMS_2022, ...TEAMS_2026].find(t => t.n === name)?.f ?? '🏳️'
}
