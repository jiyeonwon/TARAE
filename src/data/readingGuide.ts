import {cards,readings} from './readings';

export type PositionKey='past'|'present'|'future';
export type TopicKey='career'|'relationship'|'conflict'|'decision'|'burnout'|'uncertainty'|'change'|'self';
type Orientation='opening'|'acting'|'listening'|'nurturing'|'structuring'|'learning'|'choosing'|'advancing'|'enduring'|'reflecting'|'turning'|'balancing'|'pausing'|'transforming'|'integrating'|'binding'|'disrupting'|'healing'|'unclear'|'clarifying'|'awakening'|'completing';

interface DetailSeed{
 symbols:string[];
 focus:string;
 positions:Record<PositionKey,string>;
 themes:string[];
 orientation:Orientation;
}

export interface ReadingDetail{
 id:string;
 number:number;
 name:string;
 koreanName:string;
 symbols:string[];
 meaning:string;
 positive:string;
 caution:string;
 positions:Record<PositionKey,string>;
 topicAngles:Record<TopicKey,string>;
 questions:string[];
 focus:string;
 themes:string[];
 orientation:Orientation;
}

const detailSeeds:DetailSeed[]=[
 {symbols:['절벽 앞의 발걸음','별','가벼운 짐'],focus:'준비가 완벽하지 않아도 탐색해볼 수 있는 작은 시작',positions:{past:'배경에는 익숙한 틀을 벗어나 새롭게 시도하고 싶었던 흐름이 있었는지 살펴보세요.',present:'지금은 자유롭게 움직이고 싶은 마음과 감당해야 할 위험을 함께 확인할 때일 수 있어요.',future:'앞으로의 가능성은 큰 도약을 예언하기보다 안전하게 시험해볼 한 걸음을 찾는 데 있어요.'},themes:['시작','자유','위험'],orientation:'opening'},
 {symbols:['손에 든 도구','무한대','위와 아래를 잇는 손'],focus:'이미 가진 자원과 의지를 실제 행동으로 연결하는 능력',positions:{past:'이 고민을 만들기까지 이미 익히거나 시도해본 자원이 무엇이었는지 돌아보세요.',present:'지금은 부족함만 세기보다 손에 있는 시간·기술·도움을 실제 행동에 연결할 때예요.',future:'가능성은 새로운 능력이 갑자기 생기는 데보다 가진 것을 구체적으로 사용하면서 열릴 수 있어요.'},themes:['자원','실행','주도성'],orientation:'acting'},
 {symbols:['두 기둥','초승달','닫힌 두루마리'],focus:'말로 다 설명되지 않은 감각을 성급한 결론과 구분해 듣는 일',positions:{past:'배경에는 표현하지 못했지만 오래 남아 있던 느낌이나 정보가 있었는지 살펴보세요.',present:'지금은 주변의 목소리를 잠시 낮추고 반복해서 떠오르는 감각을 관찰할 때예요.',future:'가능성은 즉답보다 충분히 듣고 확인한 뒤 판단할 때 더 선명해질 수 있어요.'},themes:['직관','정보','고요'],orientation:'listening'},
 {symbols:['꽃과 곡식','왕관','넓게 열린 자리'],focus:'성과를 재촉하기보다 성장에 필요한 돌봄과 환경을 마련하는 일',positions:{past:'이 고민의 배경에서 누군가를 돌보거나 무언가를 키우느라 쓴 에너지를 돌아보세요.',present:'지금은 결과보다 몸과 마음, 관계가 자랄 수 있는 조건을 먼저 살펴볼 때예요.',future:'앞으로의 가능성은 충분한 시간과 지원을 허용할수록 천천히 자랄 수 있어요.'},themes:['돌봄','성장','환경'],orientation:'nurturing'},
 {symbols:['돌로 된 왕좌','산','곧게 선 지팡이'],focus:'책임질 범위와 지켜야 할 기준을 분명하게 세우는 일',positions:{past:'배경에는 안정과 통제를 위해 세운 규칙이 지금까지 어떤 영향을 주었는지 살펴보세요.',present:'지금은 내가 책임질 부분과 타인의 몫을 구분하고 필요한 경계를 세울 때예요.',future:'가능성은 더 강하게 밀어붙이는 것보다 지속 가능한 구조를 만들 때 안정될 수 있어요.'},themes:['경계','책임','구조'],orientation:'structuring'},
 {symbols:['두 개의 열쇠','기둥 사이의 스승','축복을 받는 사람들'],focus:'검증된 경험과 조언을 참고하되 자신의 신념과 비교하는 일',positions:{past:'이 고민의 배경에 가족·조직·관습에서 배운 기준이 얼마나 작용했는지 돌아보세요.',present:'지금은 신뢰할 만한 조언을 구하면서도 그 방식이 나에게 맞는지 확인할 때예요.',future:'가능성은 혼자 답을 만들기보다 배움과 대화를 거쳐 나만의 기준을 세울 때 열릴 수 있어요.'},themes:['배움','전통','신념'],orientation:'learning'},
 {symbols:['마주 선 두 사람','하나의 태양','겹쳐지는 원'],focus:'관계와 선택에서 내가 지키고 싶은 가치를 솔직하게 확인하는 일',positions:{past:'배경에는 관계나 선택을 위해 맞추거나 포기했던 가치가 있었는지 돌아보세요.',present:'지금은 끌림만이 아니라 서로 중요하게 여기는 것과 선택의 책임을 함께 살펴볼 때예요.',future:'가능성은 정답을 맞히는 데보다 가치에 맞는 선택을 솔직하게 나누면서 만들어질 수 있어요.'},themes:['관계','가치','선택'],orientation:'choosing'},
 {symbols:['서로 다른 두 바퀴','별이 새겨진 전차','앞을 향한 고삐'],focus:'서로 다른 힘을 하나의 방향으로 조율하며 속도를 선택하는 일',positions:{past:'배경에는 목표를 향해 빠르게 나아가느라 놓친 감정이나 조건이 있었는지 살펴보세요.',present:'지금은 추진력보다 내가 향하는 방향이 맞는지, 속도를 감당할 수 있는지 확인할 때예요.',future:'가능성은 방향을 스스로 정하고 힘을 분산시키지 않을 때 구체적인 전진으로 이어질 수 있어요.'},themes:['방향','추진','조율'],orientation:'advancing'},
 {symbols:['사자의 얼굴','부드럽게 감싸는 손','무한대'],focus:'강압이 아니라 온유함과 인내로 어려운 감정을 다루는 힘',positions:{past:'배경에는 크게 드러내지 않았지만 오래 견디고 조절해온 일이 있었는지 돌아보세요.',present:'지금은 감정을 억누르기보다 이해하고, 나를 몰아붙이지 않는 방식으로 대응할 때예요.',future:'가능성은 억지로 이기는 데보다 꾸준하고 다정한 태도를 유지할 때 단단해질 수 있어요.'},themes:['용기','인내','감정'],orientation:'enduring'},
 {symbols:['어둠을 비추는 등불','홀로 선 인물','먼 산길'],focus:'외부의 소음에서 거리를 두고 스스로의 기준을 찾는 시간',positions:{past:'배경에는 혼자 생각하거나 다른 사람의 기대에서 물러날 필요가 있었는지 살펴보세요.',present:'지금은 모든 것을 떠나는 결론보다 무엇에서 거리를 두어야 답이 들리는지 확인할 때예요.',future:'가능성은 충분한 성찰 뒤 나만의 작은 기준을 들고 다시 움직일 때 생길 수 있어요.'},themes:['성찰','거리','기준'],orientation:'reflecting'},
 {symbols:['회전하는 바퀴','네 방향의 별','되풀이되는 궤도'],focus:'통제할 수 없는 변화와 반복 속에서 대응 방식을 선택하는 일',positions:{past:'배경에서 비슷하게 되풀이된 상황이나 타이밍이 있었는지 찾아보세요.',present:'지금은 바꿀 수 없는 조건과 내가 다르게 대응할 수 있는 부분을 나누어 볼 때예요.',future:'가능성은 우연을 기다리기보다 변화가 왔을 때 잡을 준비를 하는 데서 커질 수 있어요.'},themes:['변화','반복','대응'],orientation:'turning'},
 {symbols:['수평을 이루는 저울','곧게 선 검','정면을 보는 눈'],focus:'감정과 사실을 함께 놓고 공정한 기준으로 책임을 살피는 일',positions:{past:'배경에서 사실과 추측, 각자의 책임이 어떻게 구분되어 왔는지 돌아보세요.',present:'지금은 한쪽 감정만 밀어내지 않고 확인된 사실과 필요한 기준을 정리할 때예요.',future:'가능성은 모두에게 완벽한 답보다 결과를 감당할 수 있는 공정한 선택에서 열릴 수 있어요.'},themes:['사실','균형','책임'],orientation:'balancing'},
 {symbols:['거꾸로 매달린 인물','빛나는 머리','멈춘 시간'],focus:'결정을 늦추는 것이 아니라 관점을 바꾸기 위해 의도적으로 멈추는 일',positions:{past:'배경에는 원하는 대로 움직이지 못했던 정체나 유보의 시간이 있었는지 살펴보세요.',present:'지금은 같은 방식으로 답을 밀어붙이기보다 반대편 관점에서 상황을 볼 때예요.',future:'가능성은 잠시 내려놓은 뒤 이전에는 보이지 않던 선택지를 발견하면서 생길 수 있어요.'},themes:['멈춤','관점','수용'],orientation:'pausing'},
 {symbols:['지는 태양','떨어지는 꽃잎','새로 올라오는 싹'],focus:'더 이상 맞지 않는 흐름을 마무리하고 다음을 위한 여백을 만드는 일',positions:{past:'배경에는 이미 끝났지만 완전히 정리하지 못한 역할이나 기대가 있었는지 돌아보세요.',present:'지금은 무엇을 유지할지보다 무엇이 더는 맞지 않는지 솔직하게 구분할 때예요.',future:'가능성은 모든 것을 끊는 데 있지 않고, 필요한 마무리 뒤 새 흐름을 받아들일 여백에 있어요.'},themes:['마무리','전환','여백'],orientation:'transforming'},
 {symbols:['두 잔 사이를 오가는 물','한 발씩 다른 곳에 둔 자세','잔잔한 물결'],focus:'서로 다른 필요를 섞어 무리 없이 지속할 수 있는 리듬을 찾는 일',positions:{past:'배경에서 극단을 오가거나 여러 필요를 동시에 맞추려 했던 흐름을 돌아보세요.',present:'지금은 너무 많거나 부족한 것을 살피고 작은 비율 조정부터 시도할 때예요.',future:'가능성은 단번의 해결보다 반복할 수 있는 속도와 균형을 만들 때 안정될 수 있어요.'},themes:['균형','리듬','통합'],orientation:'integrating'},
 {symbols:['느슨한 사슬','어두운 문','서로 얽힌 형상'],focus:'당연하다고 여긴 욕망·습관·압박 속에서도 선택의 여지를 찾는 일',positions:{past:'배경에서 반복되어 온 습관이나 벗어나기 어렵다고 느낀 조건을 구체적으로 살펴보세요.',present:'지금은 나를 탓하기보다 무엇이 계속 붙잡고 있는지, 어떤 대가를 치르는지 확인할 때예요.',future:'가능성은 한 번에 자유로워지는 데보다 사슬이 느슨한 지점을 알아차리고 도움을 받는 데 있어요.'},themes:['집착','습관','선택권'],orientation:'binding'},
 {symbols:['번개에 갈라진 탑','떨어지는 왕관','무너진 벽'],focus:'당연하다고 믿던 전제가 흔들릴 때 확인 가능한 기반부터 다시 세우는 일',positions:{past:'배경에는 예상 밖의 변화나 기존 믿음을 다시 보게 만든 사건이 있었는지 살펴보세요.',present:'지금은 불안을 확대하기보다 실제로 흔들린 것과 아직 남아 있는 기반을 구분할 때예요.',future:'가능성은 예전 모양을 억지로 복구하기보다 더 사실적인 구조를 새로 세울 때 생길 수 있어요.'},themes:['충격','전제','재정립'],orientation:'disrupting'},
 {symbols:['여덟 갈래 별','고요한 물결','물을 나누는 손'],focus:'확신이 크지 않아도 회복을 돕는 작은 희망과 돌봄을 이어가는 일',positions:{past:'배경에는 힘든 시간을 지나면서도 놓지 않았던 기대나 회복의 단서가 있었는지 돌아보세요.',present:'지금은 멀리 있는 낙관보다 오늘 마음과 몸을 회복시키는 작은 행동을 찾을 때예요.',future:'가능성은 희망을 증명하려 하기보다 다시 믿어볼 수 있는 경험을 쌓으면서 밝아질 수 있어요.'},themes:['희망','회복','돌봄'],orientation:'healing'},
 {symbols:['초승달과 보름달','물 위의 길','멀리 빛나는 별'],focus:'불확실한 감정과 확인된 사실을 구분하며 서두르지 않는 일',positions:{past:'배경에는 명확히 설명되지 않은 불안이나 오해가 쌓여 있었는지 살펴보세요.',present:'지금은 느낌을 무시하지 않되 상상과 사실을 나누고 더 확인할 정보를 찾을 때예요.',future:'가능성은 안개가 모두 사라지기를 기다리기보다 확인 가능한 한 걸음씩 움직일 때 드러날 수 있어요.'},themes:['불확실성','감정','확인'],orientation:'unclear'},
 {symbols:['큰 태양','활짝 핀 꽃','곧게 뻗은 빛'],focus:'이미 살아 있는 활력과 분명하게 드러난 사실을 인정하는 일',positions:{past:'배경에는 나답게 움직였거나 관계와 일이 분명하게 풀렸던 경험이 있었는지 돌아보세요.',present:'지금은 문제만 확대하기보다 실제로 잘되고 있는 부분과 힘이 나는 순간을 확인할 때예요.',future:'가능성은 억지로 긍정하는 데보다 분명한 기쁨과 강점을 더 자주 선택할 때 커질 수 있어요.'},themes:['명료함','활력','자기표현'],orientation:'clarifying'},
 {symbols:['위로 울리는 나팔','다시 일어서는 인물','열린 문'],focus:'지나온 경험을 평가보다 배움으로 읽고 지금의 부름에 새롭게 응답하는 일',positions:{past:'배경에서 아직 마음에 남은 선택이나 다시 해석하고 싶은 경험을 돌아보세요.',present:'지금은 과거의 자신을 심판하기보다 그 경험이 지금 무엇을 알려주는지 들을 때예요.',future:'가능성은 이전과 같은 출발이 아니라 배운 것을 가지고 새롭게 응답할 때 열릴 수 있어요.'},themes:['성찰','응답','재출발'],orientation:'awakening'},
 {symbols:['완성된 타원','네 방향의 표식','중심의 빛'],focus:'한 과정을 충분히 마쳤음을 인정하고 배운 것을 다음 순환에 통합하는 일',positions:{past:'배경에는 이미 완성했거나 충분히 해낸 과정이 현재 고민의 기반이 되었는지 살펴보세요.',present:'지금은 부족한 조각만 찾기보다 이 과정에서 얻은 경험과 성취를 한데 모을 때예요.',future:'가능성은 완벽한 종료보다 충분한 마무리를 인정하고 다음 단계로 넘어갈 때 열릴 수 있어요.'},themes:['완성','통합','다음 단계'],orientation:'completing'}
];

const topicDefinitions:{key:TopicKey;name:string;pattern:RegExp;prompt:string}[]=[
 {key:'burnout',name:'휴식과 소진',pattern:/피곤(?:해|하고)?|지쳤|지쳐|번아웃|힘들(?:어|고)?|무기력|쉬고 싶|휴식|버티기/,prompt:'지금 더 밀어붙일 일과 먼저 회복해야 할 부분을 구분해보세요.'},
 {key:'change',name:'변화와 이탈',pattern:/떠나(?:고|버리|야)?|그만두|벗어나|바꾸|변화|새로 시작|이사|이직/,prompt:'현재에서 벗어나고 싶은 이유와 실제로 바꾸고 싶은 조건을 나누어보세요.'},
 {key:'career',name:'진로와 학업',pattern:/진로|취업|직장|회사|학업|공부|시험|학교|전공|졸업|꿈|프로젝트/,prompt:'성과와 타인의 기대, 내가 원하는 배움과 일의 모습을 구분해보세요.'},
 {key:'relationship',name:'연애와 친밀한 관계',pattern:/연애|애인|짝사랑|남자친구|여자친구|이별|사랑|결혼|썸|연인/,prompt:'상대의 마음을 추측하기보다 내가 바라는 관계와 직접 전할 수 있는 말을 살펴보세요.'},
 {key:'conflict',name:'관계와 갈등',pattern:/친구|가족|부모|동료|상사|갈등|다퉜|싸웠|관계|사람/,prompt:'상대의 의도를 단정하기보다 확인된 일, 내가 느낀 점, 요청하고 싶은 것을 나누어보세요.'},
 {key:'decision',name:'선택과 결정',pattern:/선택|결정|고르|할까|될까|그래도 될|망설|어떻게 해야|둘 중|옮길까/,prompt:'각 선택에서 얻고 싶은 것과 감당할 수 있는 비용을 함께 비교해보세요.'},
 {key:'uncertainty',name:'불확실한 미래',pattern:/불안|걱정|막막|모르겠|확신|미래|어떻게 될|두려|예측/,prompt:'지금 확인할 수 있는 사실과 아직 알 수 없는 부분을 나누어보세요.'},
 {key:'self',name:'자기 이해',pattern:/자신|자존|내가|나를|마음|성격|나다운|정체성|감정|왜 이러/,prompt:'좋고 나쁨을 평가하기보다 반복되는 감정과 필요에 이름을 붙여보세요.'}
];

const buildTopicAngles=(focus:string,positive:string):Record<TopicKey,string>=>({
 career:`진로·학업의 맥락에서는 ${focus}을 기준으로 성과와 방향을 구분해볼 수 있어요. ${positive}`,
 relationship:`관계의 맥락에서는 상대의 속마음을 단정하기보다 ${focus}이 두 사람 사이에서 어떻게 드러나는지 이야기해보세요.`,
 conflict:`갈등의 맥락에서는 잘잘못을 서둘러 정하기보다 ${focus}을 바탕으로 사실·감정·요청을 나누어볼 수 있어요.`,
 decision:`선택의 맥락에서는 ${focus}을 각 선택지의 기대와 부담에 대입해 비교해보세요.`,
 burnout:`소진의 맥락에서는 더 버틸 방법보다 ${focus}이 회복에 어떤 조건을 요구하는지 먼저 살펴보세요.`,
 uncertainty:`불확실함의 맥락에서는 ${focus}을 바탕으로 확인 가능한 것과 아직 판단을 미룰 것을 구분해보세요.`,
 change:`변화의 맥락에서는 충동적으로 전부 바꾸기보다 ${focus}을 통해 실제로 달라져야 할 부분을 좁혀보세요.`,
 self:`자기 이해의 맥락에서는 평가보다 ${focus}이 내 감정과 필요를 어떻게 설명하는지 들어보세요.`
});

export const readingDetails:Record<string,ReadingDetail>=Object.fromEntries(cards.map((card,index)=>{
 const seed=detailSeeds[index];const base=readings[card.id];
 return [card.id,{id:card.id,number:card.number,name:card.name,koreanName:card.koreanName,symbols:seed.symbols,meaning:base.meaning,positive:base.hint,caution:base.perspective,positions:seed.positions,topicAngles:buildTopicAngles(seed.focus,base.hint),questions:base.questions,focus:seed.focus,themes:seed.themes,orientation:seed.orientation} satisfies ReadingDetail];
}));

export interface QuestionContext{
 original:string;
 topics:{key:TopicKey;name:string;prompt:string;evidence:string}[];
 evidence:string[];
 summary:string;
 isSpecific:boolean;
}

export function analyzeQuestion(question:string):QuestionContext{
 const original=question.trim();const matches=topicDefinitions.flatMap(topic=>{const match=original.match(topic.pattern);return match?[{key:topic.key,name:topic.name,prompt:topic.prompt,evidence:match[0]}]:[];});
 const evidence=[...new Set(matches.map(match=>match.evidence))].slice(0,4);
 const summary=matches.length
  ?`질문에 ${evidence.map(value=>`‘${value}’`).join(', ')}라는 표현이 들어 있어요. ${matches.slice(0,3).map(match=>match.name).join(' · ')}의 맥락을 한 가지로 줄이지 않고 함께 살펴볼게요.`
  :'질문의 표현만으로 한 가지 주제를 단정하기 어려워요. 카드가 건네는 관점을 바탕으로 리더가 구체적인 맥락을 더 물어보세요.';
 return {original,topics:matches,evidence,summary,isSpecific:matches.length>0};
}

const positionNames:Record<PositionKey,string>={past:'과거 · 배경',present:'현재 · 핵심 상황',future:'미래 · 가능성'};
const positionPrompts:Record<PositionKey,string>={
 past:'이 흐름이 시작되거나 반복된 계기는 무엇이었나요?',
 present:'지금 가장 크게 영향을 주는 조건이나 감정은 무엇인가요?',
 future:'이 가능성을 살리거나 피하기 위해 지금 확인할 수 있는 한 가지는 무엇인가요?'
};

export interface CardConnection{
 context:string;
 cardMeaning:string;
 connection:string;
 leaderHint:string;
 question:string;
}

export function buildCardConnection(cardId:string,question:string,position:PositionKey):CardConnection{
 const detail=readingDetails[cardId];const context=analyzeQuestion(question);const topics=context.topics.slice(0,2);
 const topicText=topics.length?topics.map(topic=>detail.topicAngles[topic.key]).join(' '):`${detail.focus}을 질문자의 실제 상황에서 어떻게 느끼는지 먼저 확인해보세요.`;
 const quoted=context.evidence.length?`질문의 ${context.evidence.slice(0,2).map(value=>`‘${value}’`).join('와 ')}라는 표현을 그대로 짚어주세요.`:'질문에 드러나지 않은 사실은 추측하지 말고 필요한 맥락을 먼저 물어보세요.';
 return {
  context:context.summary,
  cardMeaning:`${detail.koreanName}의 ${detail.symbols.join(', ')}은 ${detail.focus}을 상징해요. ${detail.meaning}`,
  connection:`${positionNames[position]} 자리에서는 ${detail.positions[position]} ${topicText}`,
  leaderHint:`${quoted} 그런 다음 “${detail.koreanName} 카드는 ${detail.focus}을 함께 살펴보자고 말하는 것 같아”라고 시작해보세요.`,
  question:`${detail.questions[position==='past'?0:1]} ${positionPrompts[position]}`
 };
}

const themeLabels:Record<string,string>={시작:'새로운 출발',자유:'자율성',위험:'준비와 위험',자원:'가진 자원',실행:'실행',주도성:'주도성',직관:'직관',정보:'확인할 정보',고요:'고요',돌봄:'돌봄',성장:'성장',환경:'환경',경계:'경계',책임:'책임',구조:'구조',배움:'배움',전통:'익숙한 기준',신념:'신념',관계:'관계',가치:'가치',선택:'선택',방향:'방향',추진:'추진력',조율:'조율',용기:'용기',인내:'인내',감정:'감정',성찰:'성찰',거리:'거리 두기',기준:'기준',변화:'변화',반복:'반복',대응:'대응',사실:'사실',균형:'균형',멈춤:'멈춤',관점:'관점 전환',수용:'수용',마무리:'마무리',전환:'전환',여백:'여백',리듬:'리듬',통합:'통합',집착:'집착',습관:'습관',선택권:'선택권',충격:'흔들림',전제:'전제',재정립:'재정립',희망:'희망',회복:'회복',불확실성:'불확실성',확인:'확인',명료함:'명료함',활력:'활력',자기표현:'자기표현',응답:'응답',재출발:'재출발',완성:'완성','다음 단계':'다음 단계'};

export interface SpreadConnection{
 flow:string;
 links:string[];
 relationship:string;
 questions:string[];
}

export function buildSpreadConnection(cardIds:string[],question:string):SpreadConnection{
 const [past,present,future]=cardIds.map(id=>readingDetails[id]);const context=analyzeQuestion(question);
 if(!past||!present||!future)return {flow:'세 장의 카드가 모두 선택되면 흐름을 연결할 수 있어요.',links:[],relationship:'',questions:[]};
 const shared=past.themes.filter(theme=>present.themes.includes(theme)||future.themes.includes(theme));
 const relationship=shared.length
  ?`세 카드에서는 ${[...new Set(shared)].map(theme=>themeLabels[theme]??theme).join(' · ')}의 주제가 이어져요. 같은 주제라도 과거의 배경, 현재의 선택, 미래의 가능성에서 역할이 어떻게 달라지는지 비교해보세요.`
  :`${past.koreanName}의 ${themeLabels[past.themes[0]]??past.themes[0]}, ${present.koreanName}의 ${themeLabels[present.themes[0]]??present.themes[0]}, ${future.koreanName}의 ${themeLabels[future.themes[0]]??future.themes[0]}은 서로 다른 방향을 보여줘요. 억지로 하나의 결론으로 합치지 말고 어떤 관점이 지금 질문에 더 필요한지 대화해보세요.`;
 const topicPrompt=context.topics[0]?.prompt??'질문자가 카드의 흐름과 실제 상황이 어디에서 닮고 다른지 설명할 수 있도록 물어보세요.';
 return {
  flow:`${past.koreanName}은 고민의 배경에서 ${past.focus}을, ${present.koreanName}은 현재 ${present.focus}을 살펴보게 해요. ${future.koreanName}은 정해진 결말이 아니라 ${future.focus}을 앞으로 시험해볼 가능성으로 제안해요.`,
  links:[
   `배경에서 현재로: ${past.koreanName}의 ${themeLabels[past.themes[0]]??past.themes[0]}이 ${present.koreanName}의 ${themeLabels[present.themes[0]]??present.themes[0]}과 어떤 방식으로 이어졌는지 물어보세요.`,
   `현재에서 가능성으로: ${present.koreanName}의 관점을 그대로 유지할 때와 ${future.koreanName}의 관점을 더할 때 무엇이 달라지는지 비교해보세요.`
  ],
  relationship,
  questions:[past.questions[0],present.questions[1],`${topicPrompt} ${future.questions[1]}`]
 };
}
