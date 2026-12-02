// Lofty Letters — the word list the game accepts, and the letter bag the rain
// draws from. Plain data: every word here is a common English word of 3 to 8
// letters, written out for this game. The rain bag is weighted the way English
// is weighted, so vowels and common consonants fall more often than rare ones.

export const WORD_LIST =
  'act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe ' +
  'bad bag ban bar bat bay bed bee beg bet big bit bow box boy bus but buy cab can cap car ' +
  'cat cod cog cow coy cry cub cup cut dam day den dew did die dig dim dip dog dot dry due dug ' +
  'ear eat eel egg elf elk elm end era eve eye fan far fat fee few fig fin fir fit fix flu fly ' +
  'fog for fox fun fur gap gas gem get gig gin gum gun gut guy gym ham has hat hay hen her hey ' +
  'hid him hip his hit hog hop hot how hub hue hug hum hut ice ill ink inn ion jam jar jaw jay ' +
  'jet job jog joy jug jump junk just keen keep kept key kid kin kind king kiss kite kit knee ' +
  'knew knit knot know lab lad lag lam lap law lay lead leaf leak lean leap left leg let lid ' +
  'lie life lift like limb line link lion lip list lit live load loan lock log lone long look ' +
  'lord lose loss lost lot loud love low luck made mail main make male mall man map mar mark ' +
  'mars mate math may men mend menu meow mere mess met mix mode mom mood moon moor more morn ' +
  'most move much mud mug mule muse must mute myth nail name nap near neat neck need nest net ' +
  'new news next nice nick night nine nod none noon nor nose note now nut oak oar oat odd off ' +
  'oil old one only open opt or orb ore our out owl own ox pad page pain pair pale palm pan ' +
  'pane pant park part pass past path pat paw pay pea peak pear peat pen pep per pet pew pie pig ' +
  'pin pink pipe pit pity plan play plea plot plug plus pod poem poet pole poll pond pool poor ' +
  'pop port pose post pot pour pram pray prep prey pride prime print prior prize pro prod prop ' +
  'proud prove pry pub puff pull pulp pulse pump punch pupil pure purr push put quad quay queen ' +
  'query quest quick quiet quilt quit quite quiz quote race rack rage raid rain raise rake ram ' +
  'ramp ran rang rank rant rap rare rash rat rate raw ray reach react read real realm reap rear ' +
  'reason rebel recap redo reed reel refer reign rein relay relief rely remain remark remedy ' +
  'remind remote remove rent repair repeat reply report rescue resent reserve reside resign ' +
  'resist resort rest result resume retail retain retire return reveal review reward rib rice ' +
  'rich ride ridge rifle right rigid ring rinse riot ripe rise risk river road roam roar roast ' +
  'rob rock rod role roll roof room root rope rose rot rough round route row royal rub rude rug ' +
  'ruin rule run rural rush rust sad safe sail sale salt same sand sane sang sank sap sat save ' +
  'say scale scan scar scene scent school scope score scout scrap screen screw sea seal seam ' +
  'search season seat second secret see seed seek seem seen seep sell send sense sent serve set ' +
  'settle seven sever sew shade shake shall shame shape share sharp shave she shed sheep sheet ' +
  'shelf shell shift shine ship shirt shock shoe shoot shop shore short shot should shout show ' +
  'shown shut shy sick side sigh sight sign silk silly silver similar simple since sing single ' +
  'sink sir sister sit site six size ski skill skin skirt sky slab slack slam slap slash slave ' +
  'sleep sleeve slice slide slight slim slip slope slow small smart smell smile smoke smooth ' +
  'snack snake snap snow so soap sober sock soft soil solar sold sole solid solve some son song ' +
  'soon sore sort soul sound soup sour south space spare spark speak spear special speed spell ' +
  'spend sphere spill spin spine spirit split spoil spoke spoon sport spot spray spread spring ' +
  'square stable staff stage stain stair stake stand star start state station stay steady steak ' +
  'steal steam steel steep steer stem step stick stiff still sting stir stock stone stood stool ' +
  'stop store storm story stove straight strain strange strap straw stream street stress stretch ' +
  'strict stride strike string strip stroke strong struggle student studio study stuff style ' +
  'subject submit such sudden suffer sugar suit suite sum summer sun sunny super supply support ' +
  'sure surface surge survey survive sweet swim swing switch symbol system table tackle tail ' +
  'take tale talk tall tank tap tape target task taste tax tea teach team tear tech tell tend ' +
  'tennis tent term test text than thank that the their them then there these they thick thief ' +
  'thin thing think third this those though thought thousand threat three throat through throw ' +
  'thumb thus ticket tide tie tight tile till time tin tiny tip tire title to toast today toe ' +
  'together toilet token told toll tomato tone tongue tonight too tool tooth top topic total ' +
  'touch tough tour toward towel tower town toy trace track trade trail train trait travel tread ' +
  'treat tree trend trial tribe trick tried trip troop truck true truly trunk trust truth try ' +
  'tube tune turn tutor twice twin two type ugly ultimate unable uncle under unit united unity ' +
  'unless until upon upper upset urban urge use used useful user usual vacant valid valley value ' +
  'van vary vast veil vein verb very vessel veteran via victim victory view village vine violent ' +
  'virtual virtue virus visible vision visit visual vital vivid voice volume vote voyage wage ' +
  'wait wake walk wall wander want war warm warn wash waste watch water wave way weak wealth ' +
  'weapon wear weather web week weigh weird welcome well west wet what wheel when where which ' +
  'while whip whisper white who whole whose why wide widow width wife wild will win wind window ' +
  'wine wing winner winter wipe wire wise wish with within without witness wolf woman wonder ' +
  'wood wool word work world worry worth would wound wrap write writer wrong yard year yell ' +
  'yellow yes yet yield you young your youth zone zoo';

export const WORD_SET = new Set(WORD_LIST.split(' '));

/** The rain bag: one draw is one falling letter, weighted like English. */
export const RAIN_BAG =
  'EEEEEEEEAAAAIIIIOOOOOOONNNNRRRRTTTTLLLLSSSSUUUUDDDDGGGGBBCCMMPPFFHHVVWWYYKJXQZ';

/** True when `word` is a word the game accepts (3+ letters, in the list). */
export function isWord(word) {
  return word.length >= 3 && WORD_SET.has(word.toLowerCase());
}
