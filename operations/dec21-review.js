/* Shanghai weekly review, 21 Dec 2026. Frozen organization aggregates only.
   The week plan and store record editors remain separate. */
(function (root) {
 'use strict';
 const id='2026-12-21', cutoff='2026-12-20', reportCutoff='2026-12-20';
 const shops=[
  {"region":"花木大区","store":"仁恒河滨城店","goal":8,"met":3,"stock":54,"visits":5,"shopTop":[2,8],"unitTop":[1,9],"lastGoal":2,"net":1,"proposal":3,"fresh":7,"freshTop":1,"priorTop":13,"gifts":2,"listed":8,"repeat":1,"info":1,"relation":0,"unclear":2,"action":"优先核实新挂牌门店 TOP 的可约时间","first11":[0,0],"first12":[0,0],"weekMet":1,"weekVisits":1,"weekFirst":1},
  {"region":"花木大区","store":"碧云店","goal":8,"met":5,"stock":33,"visits":5,"shopTop":[1,8],"unitTop":[2,6],"lastGoal":2,"net":1,"proposal":2,"fresh":6,"freshTop":1,"priorTop":10,"gifts":0,"listed":6,"repeat":0,"info":1,"relation":3,"unclear":1,"action":"核实新挂牌门店 TOP 的出售期限","first11":[1,0],"first12":[0,0],"weekMet":1,"weekVisits":1,"weekFirst":1},
  {"region":"花木大区","store":"御翠园店","goal":21,"met":4,"stock":52,"visits":6,"shopTop":[1,8],"unitTop":[2,11],"lastGoal":7,"net":1,"proposal":11,"fresh":5,"freshTop":0,"priorTop":16,"gifts":0,"listed":5,"repeat":1,"info":0,"relation":1,"unclear":3,"action":"至少补 6 套，结合近期咨询邀约","first11":[0,1],"first12":[0,0],"weekMet":1,"weekVisits":1,"weekFirst":1},
  {"region":"花木大区","store":"浦东别墅旗舰店","goal":21,"met":5,"stock":64,"visits":7,"shopTop":[1,8],"unitTop":[2,7],"lastGoal":7,"net":1,"proposal":10,"fresh":8,"freshTop":0,"priorTop":12,"gifts":3,"listed":8,"repeat":1,"info":1,"relation":0,"unclear":4,"action":"至少补 2 套，核实城市报告到店","first11":[0,0],"first12":[0,0],"weekMet":2,"weekVisits":3,"weekFirst":1},
  {"region":"陆家嘴大区","store":"星河湾店","goal":21,"met":6,"stock":129,"visits":7,"shopTop":[0,8],"unitTop":[1,11],"lastGoal":6,"net":0,"proposal":10,"fresh":9,"freshTop":1,"priorTop":17,"gifts":0,"focus":"两项重合","listed":9,"repeat":1,"info":2,"relation":0,"unclear":4,"action":"先约新挂牌门店 TOP，另补至少 1 套","first11":[0,0],"first12":[0,0],"weekMet":0,"weekVisits":0,"weekFirst":0},
  {"region":"陆家嘴大区","store":"陆家嘴金融中心店","goal":14,"met":3,"stock":78,"visits":3,"shopTop":[0,8],"unitTop":[1,11],"lastGoal":5,"net":0,"proposal":7,"fresh":10,"freshTop":2,"priorTop":16,"gifts":0,"focus":"两项重合","listed":11,"repeat":0,"info":0,"relation":0,"unclear":3,"action":"先核实 1 套新挂牌门店 TOP 的回复","first11":[0,0],"first12":[0,0],"weekMet":0,"weekVisits":0,"weekFirst":0},
  {"region":"陆家嘴大区","store":"陆家嘴旗舰店","goal":19,"met":9,"stock":96,"visits":10,"shopTop":[2,8],"unitTop":[0,11],"lastGoal":5,"net":3,"proposal":6,"fresh":11,"freshTop":2,"priorTop":15,"gifts":2,"focus":"新挂牌集中","listed":11,"repeat":1,"info":4,"relation":1,"unclear":4,"action":"核实 2 套新挂牌户型 TOP 的约见时间","highlight":["净增改善并列第一","前周 0 套，上周 3 套，增加 3 套","核实 2 套首见及另 1 套入列的原因"],"first11":[0,0],"first12":[0,0],"weekMet":2,"weekVisits":2,"weekFirst":2},
  {"region":"陆家嘴大区","store":"陆家嘴滨江店","goal":23,"met":13,"stock":100,"visits":19,"shopTop":[4,8],"unitTop":[2,19],"lastGoal":6,"net":4,"proposal":6,"fresh":5,"freshTop":0,"priorTop":21,"gifts":4,"listed":6,"repeat":4,"info":5,"relation":0,"unclear":8,"action":"至少补 1 套，核实 3 套新挂牌复见反馈","first11":[1,0],"first12":[1,0],"weekMet":8,"weekVisits":8,"weekFirst":4},
  {"region":"陆家嘴大区","store":"顶级豪宅部","goal":25,"met":15,"stock":89,"visits":20,"shopTop":[4,10],"unitTop":[3,10],"lastGoal":7,"net":6,"proposal":6,"fresh":7,"freshTop":1,"priorTop":12,"gifts":4,"focus":"新挂牌集中","listed":9,"repeat":4,"info":2,"relation":6,"unclear":7,"action":"从 7 套未见新挂牌中优先约门店 TOP","highlight":["净增量最高、改善并列第一","净增由 3 套升至 6 套，周实见 6 套均为本月首见","核实 2 套新挂牌的邀约依据及业主回复"],"first11":[0,1],"first12":[1,1],"weekMet":6,"weekVisits":7,"weekFirst":6},
  {"region":"徐汇大区","store":"嘉御庭公馆店","goal":10,"met":1,"stock":40,"visits":1,"shopTop":[0,4],"unitTop":[1,6],"lastGoal":4,"net":0,"proposal":6,"fresh":2,"freshTop":0,"priorTop":9,"gifts":0,"focus":"门店 TOP 零覆盖","listed":2,"repeat":0,"info":0,"relation":0,"unclear":1,"action":"逐套核实 4 套门店 TOP，另选未见房源","first11":[0,0],"first12":[0,0],"weekMet":0,"weekVisits":0,"weekFirst":0},
  {"region":"徐汇大区","store":"尚海湾店","goal":12,"met":8,"stock":67,"visits":12,"shopTop":[2,8],"unitTop":[1,10],"lastGoal":3,"net":3,"proposal":3,"fresh":3,"freshTop":1,"priorTop":14,"gifts":1,"listed":4,"repeat":1,"info":2,"relation":0,"unclear":6,"action":"先约 1 套新挂牌门店 TOP","first11":[0,0],"first12":[1,0],"weekMet":4,"weekVisits":5,"weekFirst":3},
  {"region":"徐汇大区","store":"徐汇滨江店","goal":19,"met":9,"stock":74,"visits":17,"shopTop":[3,8],"unitTop":[3,12],"lastGoal":5,"net":2,"proposal":6,"fresh":3,"freshTop":0,"priorTop":14,"gifts":5,"listed":3,"repeat":3,"info":3,"relation":1,"unclear":5,"action":"至少补 3 套，核实复见后的交易条件","first11":[1,0],"first12":[0,0],"weekMet":3,"weekVisits":4,"weekFirst":1},
  {"region":"滨江古北大区","store":"融创滨江壹号院店","goal":20,"met":9,"stock":53,"visits":16,"shopTop":[4,8],"unitTop":[4,12],"lastGoal":6,"net":3,"proposal":7,"fresh":2,"freshTop":0,"priorTop":12,"gifts":3,"listed":3,"repeat":6,"info":4,"relation":2,"unclear":3,"action":"至少补 5 套，核实带看与出价反馈","first11":[0,0],"first12":[0,1],"weekMet":6,"weekVisits":8,"weekFirst":3},
  {"region":"滨江古北大区","store":"长宁古北店","goal":6,"met":2,"stock":23,"visits":2,"shopTop":[2,8],"unitTop":[0,5],"lastGoal":2,"net":1,"proposal":3,"fresh":5,"freshTop":3,"priorTop":8,"gifts":1,"listed":5,"repeat":0,"info":0,"relation":1,"unclear":1,"action":"优先核实 3 套新挂牌 TOP","first11":[0,0],"first12":[0,0],"weekMet":1,"weekVisits":1,"weekFirst":1},
  {"region":"黄浦大区","store":"黄浦滨江店","goal":17,"met":15,"stock":78,"visits":21,"shopTop":[5,8],"unitTop":[1,7],"lastGoal":2,"net":4,"proposal":1,"fresh":1,"freshTop":0,"priorTop":9,"gifts":10,"listed":5,"visitPlan":["已沟通方案，重点跟进两套房","结合磋商进度安排拜访"],"repeat":4,"info":7,"relation":1,"unclear":7,"action":"核实剩余 1 套新挂牌的邀约条件","highlight":["周达成率最高","净增 4 套，目标 2 套，达成 200%","结合目标基数，核实首见后的出售条件"],"first11":[0,1],"first12":[1,0],"weekMet":5,"weekVisits":6,"weekFirst":3},
  {"region":"黄浦大区","store":"新天地一店","goal":13,"met":8,"stock":59,"visits":9,"shopTop":[2,8],"unitTop":[2,11],"lastGoal":2,"net":1,"proposal":3,"fresh":10,"freshTop":1,"priorTop":14,"gifts":5,"focus":"新挂牌集中","listed":10,"visitPlan":["部分店组已启动安排","核对已约业主及首见、复见分布"],"repeat":1,"info":3,"relation":0,"unclear":5,"action":"优先核实 1 套新挂牌户型 TOP","first11":[0,0],"first12":[0,0],"weekMet":2,"weekVisits":2,"weekFirst":1},
  {"region":"黄浦大区","store":"新天地二店","goal":14,"met":6,"stock":60,"visits":6,"shopTop":[3,8],"unitTop":[1,12],"lastGoal":4,"net":2,"proposal":5,"fresh":7,"freshTop":0,"priorTop":16,"gifts":0,"listed":8,"visitPlan":["已讨论圣诞送礼的适用性","确认两位经理的安排及支持需求"],"repeat":0,"info":3,"relation":0,"unclear":3,"action":"跟进 7 套新挂牌，明确业主可约时间","first11":[0,0],"first12":[0,1],"weekMet":2,"weekVisits":2,"weekFirst":2},
  {"region":"黄浦大区","store":"复兴香园店","goal":23,"met":16,"stock":77,"visits":24,"shopTop":[5,8],"unitTop":[4,12],"lastGoal":5,"net":5,"proposal":5,"fresh":7,"freshTop":2,"priorTop":9,"gifts":4,"focus":"新挂牌集中","listed":9,"visitPlan":["经理已索取采购链接","核实下单与到货时间"],"repeat":7,"info":7,"relation":1,"unclear":8,"action":"核实 2 套新挂牌 TOP 的邀约进度","first11":[0,0],"first12":[1,0],"weekMet":7,"weekVisits":7,"weekFirst":4}
 ];
 const reports={"仁恒河滨城店":{"region":"花木大区","counts":[1,1,4,8]},"御翠园店":{"region":"花木大区","counts":[3,0,7,10]},"浦东别墅旗舰店":{"region":"花木大区","counts":[4,2,12,48]},"碧云店":{"region":"花木大区","counts":[1,1,3,5]},"星河湾店":{"region":"陆家嘴大区","counts":[5,1,14,20]},"陆家嘴旗舰店":{"region":"陆家嘴大区","counts":[1,1,13,27]},"陆家嘴滨江店":{"region":"陆家嘴大区","counts":[7,2,18,42]},"陆家嘴金融中心店":{"region":"陆家嘴大区","counts":[0,0,2,13]},"顶级豪宅部":{"region":"陆家嘴大区","counts":[1,5,13,44]},"嘉御庭公馆店":{"region":"徐汇大区","counts":[7,1,15,22]},"尚海湾店":{"region":"徐汇大区","counts":[5,2,14,29]},"徐汇一店":{"region":"徐汇大区","counts":[6,0,18,34]},"徐汇滨江店":{"region":"徐汇大区","counts":[1,2,9,18]},"Hmall中心店":{"region":"滨江古北大区","counts":[0,0,3,9]},"Hmall旗舰店":{"region":"滨江古北大区","counts":[1,2,8,15]},"融创滨江壹号院店":{"region":"滨江古北大区","counts":[2,7,14,35]},"长宁古北店":{"region":"滨江古北大区","counts":[1,2,7,11]},"复兴香园店":{"region":"黄浦大区","counts":[5,1,17,41]},"新天地一店":{"region":"黄浦大区","counts":[0,0,2,5]},"新天地二店":{"region":"黄浦大区","counts":[0,1,2,15]},"黄浦滨江店":{"region":"黄浦大区","counts":[7,5,41,56]}};
 const checkpoints='<div class="d21-dates"><div><small>12/21—22</small><b>目标确认</b><span>确认分店目标和优先房源</span></div><div><small>12/23</small><b>邀约进度</b><span>分列已见、已约待见、未约成</span></div><div><small>12/24—25</small><b>圣诞拜访</b><span>核对两类首见与业主反馈</span></div><div><small>12/27 截止 · 28 日复盘</small><b>核算净增</b><span>按区复核新增、退出及目标差额</span></div></div>';
 const content={
  m1:`
<div class="d21-lead"><b>12 月目标完成 45.67%，距月目标还差 <em class="d21-gap">163 套</em></b><span>截至 12 月 20 日，月达成率低于时间进度 18.85 个百分点。</span></div>
<div class="ribbon"><div><span>本月目标</span><strong>300 套</strong><small>18 店已分配 294 套，待分配 6 套</small></div><div><span>本月进度</span><strong>137 套</strong><small>累计面见 190 次 · 在售覆盖 11.17%</small></div><div><span>上周目标 80 套</span><strong>已完成 38 套</strong><small>完成 47.50% · 距目标差 42 套</small></div><div><span>本周目标</span><strong>100 套</strong><small>12 月 21—27 日 · 累计目标 237 套</small></div></div>
<div class="line"><strong>本周重点</strong><div>门店 TOP 本月零面见的 3 店，上周全盘净增也为零。12 月新挂牌集中的 6 店中，有 2 店与前者重合。合计关注 7 店。<a href="#review-company-week-plan" class="goto">查看目标与分工</a></div></div>
<details class="d21-more"><summary><span>全盘与双 TOP 月度进度</span><small>门店 TOP 差 31 套 · 户型 TOP 差 44 套</small></summary><div class="morebody">
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">统计范围</th><th scope="col">在售</th><th scope="col">月目标</th><th scope="col">12/13 已见</th><th scope="col">12/20 已见</th><th scope="col">月达成率</th><th scope="col">月缺口</th></tr></thead><tbody><tr><td>全盘</td><td>1,226</td><td>300</td><td>99</td><td>137</td><td>45.67%</td><td>163</td></tr><tr><td>门店 TOP</td><td>142</td><td>72</td><td>31</td><td>41</td><td>56.94%</td><td>31</td></tr><tr><td>户型 TOP</td><td>182</td><td>75</td><td>21</td><td>31</td><td>41.33%</td><td>44</td></tr></tbody></table></div>
<div class="hint">以 20 日在售量为分母，全盘面见率 11.17%，门店 TOP 28.87%，户型 TOP 17.03%。两类 TOP 有重合，缺口不能相加。</div>
</div></details>
`,
  strategy:`
<h3>12 月新挂牌首见从 5 套降至 3 套，TOP 首见降至 0 套</h3>
<div class="d21-matrix d21-trends"><div class="d21-mhead"><span>观察指标</span><span>12 月 7—13 日</span><span>12 月 14—20 日</span><span>环比变化</span></div>
<div class="d21-mrow"><div data-metric="观察指标"><b>全盘实见</b><small>按 20 日在售范围回算，按房源去重</small></div><div data-metric="12 月 7—13 日">50 套</div><div data-metric="12 月 14—20 日">51 套</div><div data-metric="环比变化">多 1 套</div></div>
<div class="d21-mrow"><div data-metric="观察指标"><b>全盘本月首见</b><small>本月第一次面见发生在当周</small></div><div data-metric="12 月 7—13 日">40 套</div><div data-metric="12 月 14—20 日">34 套</div><div data-metric="环比变化"><em class="d21-gap">少 6 套</em></div></div>
<div class="d21-mrow"><div data-metric="观察指标"><b>11、12 月新挂牌实见</b><small>含本月首见及此前已见</small></div><div data-metric="12 月 7—13 日">11 套</div><div data-metric="12 月 14—20 日">12 套</div><div data-metric="环比变化">多 1 套</div></div>
<div class="d21-mrow"><div data-metric="观察指标"><b>11、12 月新挂牌首见</b><small>实现首见的门店由 7 家降至 5 家</small></div><div data-metric="12 月 7—13 日">8 套</div><div data-metric="12 月 14—20 日">6 套</div><div data-metric="环比变化"><em class="d21-gap">少 2 套</em></div></div>
</div>
<div class="line"><strong>经营判断</strong><div>11 月挂牌首见两周均为 3 套。12 月挂牌两周各见 6 套，其中此前已见从 1 套增至 3 套，首见覆盖没有扩大。</div></div>
<div class="line"><strong>本周调整</strong><div>12 月新挂牌还有 108 套未见，其中 15 套为 TOP。项目负责人按店标注，BP 与店总核实优先房源、业主回复和约见时间。</div></div>
<details class="d21-more"><summary><span>两周完整数据对比</span><small>11 月和 12 月挂牌分别看 · 实见、首见与复见</small></summary><div class="morebody">
<h3>全盘首见减少 6 套，此前已见增加 7 套</h3>
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">面见日期</th><th scope="col">实见套数</th><th scope="col">面见次数</th><th scope="col">本月首见</th><th scope="col">此前已见</th><th scope="col">此前已见中 TOP</th><th scope="col">新挂牌首见</th></tr></thead><tbody><tr><td>12/07—13</td><td>50</td><td>61</td><td>40</td><td>10</td><td>7</td><td>8</td></tr><tr><td>12/14—20</td><td>51</td><td>58</td><td>34</td><td>17</td><td>13</td><td>6</td></tr></tbody></table></div>
<div class="hint">两周均按 12 月 20 日在售房源和最新面见记录回算。7—13 日原归档为 45 套、56 次，本表用于比较同一批在售房源。TOP 含门店 TOP 和户型 TOP，按房源去重。</div>
<h3>11 月挂牌首见持平，12 月挂牌首见少 2 套</h3>
<div class="tablebox twoPeriods" tabindex="0"><table><thead><tr><th scope="col">挂牌月份</th><th scope="col">面见日期</th><th scope="col">实见套数</th><th scope="col">本月首见</th><th scope="col">此前已见</th><th scope="col">首见中 TOP</th><th scope="col">面见次数</th></tr></thead><tbody><tr><td>11 月</td><td>12/07—13</td><td>5</td><td>3</td><td>2</td><td>2</td><td>7</td></tr><tr><td>11 月</td><td>12/14—20</td><td>6</td><td>3</td><td>3</td><td>2</td><td>7</td></tr><tr><td>12 月</td><td>12/07—13</td><td>6</td><td>5</td><td>1</td><td>3</td><td>8</td></tr><tr><td>12 月</td><td>12/14—20</td><td>6</td><td>3</td><td>3</td><td>0</td><td>7</td></tr><tr class="tot"><td>合计</td><td>12/07—13</td><td>11</td><td>8</td><td>3</td><td>5</td><td>15</td></tr><tr class="tot"><td>合计</td><td>12/14—20</td><td>12</td><td>6</td><td>6</td><td>2</td><td>14</td></tr></tbody></table></div>
<div class="hint">实见套数＝本月首见＋此前已见。首见按 12 月第一次面见日期统计，周内多次见同一套房只增加次数。</div>
<div class="line"><strong>首见来源</strong><div>11 月挂牌的 3 套来自御翠园、黄浦滨江、顶级豪宅部。12 月挂牌的 3 套来自顶级豪宅部、融创滨江壹号院、新天地二店。</div></div>
<div class="line"><strong>复见情况</strong><div>6 套此前已见的新挂牌中，陆家嘴滨江 3 套、复兴香园 2 套、徐汇滨江 1 套。复见后重点核实业主对出价、带看安排或出售时间的态度变化。</div></div>
<h3>6 家店占全司 12 月新挂牌未见房源的一半</h3>
<div class="tablebox stockfocus" tabindex="0"><table><thead><tr><th scope="col">门店范围</th><th scope="col">12 月挂牌在售</th><th scope="col">本月已见</th><th scope="col">本月未见</th><th scope="col">面见覆盖率</th></tr></thead><tbody><tr><td>挂牌量最高的三档（6 店）</td><td>59 套</td><td>5 套</td><td>54 套</td><td>8.5%</td></tr><tr><td>其余 12 店</td><td>63 套</td><td>9 套</td><td>54 套</td><td>14.3%</td></tr><tr class="tot"><td>全司 18 店</td><td>122 套</td><td>14 套</td><td>108 套</td><td>11.5%</td></tr></tbody></table></div>
<div class="hint">按 12 月挂牌且仍在售的套数分档。11 套、10 套、9 套分别有 2 店、1 店、3 店。6 店上周实见 3 套 12 月挂牌房源，其中仅顶级豪宅部首见 1 套。</div>
<div class="callout"><b>清单发出后，首见覆盖尚未扩大。</b>已有店总索取明细，现有记录无法判断其余房源是尚未选定、未约成还是已约待见。BP 分店核实并记录原因。</div>
<div class="line"><strong>结果检核</strong><div>12 月 25 日按周一至周五对比。上述 6 店在 14—18 日首见 12 月挂牌房源 1 套，涉及 1 店，其中 TOP 0 套。周日再按完整一周核算。</div></div>
</div></details>
`,
  stores:`
<details class="d21-more"><summary><span>5 个大区与 18 家门店业绩</span><small>15 店实现净增 · 3 店达标 · 3 店净增为零</small></summary><div class="morebody">
<h3>陆家嘴净增 13 套居首，黄浦周达成率 92.31% 最高</h3>
<div class="tablebox frontalloc" tabindex="0"><table><thead><tr><th scope="col">大区</th><th scope="col">本月已见 / 目标</th><th scope="col">月达成率</th><th scope="col">上周净增 / 目标</th><th scope="col">上周达成率</th><th scope="col">上周缺口</th><th scope="col">本周目标</th></tr></thead><tbody><tr><td>花木</td><td>17 / 58</td><td>29.31%</td><td>4 / 18</td><td>22.22%</td><td>14</td><td>26</td></tr><tr><td>陆家嘴</td><td>46 / 102</td><td>45.10%</td><td>13 / 29</td><td>44.83%</td><td>16</td><td>35</td></tr><tr><td>徐汇</td><td>18 / 41</td><td>43.90%</td><td>5 / 12</td><td>41.67%</td><td>7</td><td>15</td></tr><tr><td>滨江古北</td><td>11 / 26</td><td>42.31%</td><td>4 / 8</td><td>50.00%</td><td>4</td><td>10</td></tr><tr><td>黄浦</td><td>45 / 67</td><td>67.16%</td><td>12 / 13</td><td>92.31%</td><td>1</td><td>14</td></tr></tbody></table></div>
<p>本周目标 100 套，按 12 月 20 日各店距月目标的差额分配，大区目标由门店加总　<a class="goto" href="#review-company-week-plan">查看 18 店目标分解</a></p>
<p class="intro"><b>黄浦滨江、复兴香园、尚海湾达到周目标。</b>星河湾、陆家嘴金融中心、嘉御庭公馆全盘净增为零，门店 TOP 本月也未覆盖。</p>
<div class="tablebox dense" tabindex="0"><table><thead><tr><th scope="col">大区</th><th scope="col">门店</th><th scope="col">月<br>目标</th><th scope="col">月<br>已见</th><th scope="col">月达成</th><th scope="col">在售</th><th scope="col">面见率</th><th scope="col">面见<br>次数</th><th scope="col">门店<br>TOP</th><th scope="col">户型<br>TOP</th><th scope="col">周<br>目标</th><th scope="col">周<br>净增</th><th scope="col">周达成</th><th scope="col">12 月挂牌<br>未见 / TOP</th></tr></thead><tbody><tr><td>花木</td><td>仁恒河滨城店</td><td>8</td><td>3</td><td>37.50%</td><td>54</td><td>5.56%</td><td>5</td><td>2/8</td><td>1/9</td><td>2</td><td>1</td><td>50.00%</td><td>7 / 1</td></tr><tr><td>花木</td><td>碧云店</td><td>8</td><td>5</td><td>62.50%</td><td>33</td><td>15.15%</td><td>5</td><td>1/8</td><td>2/6</td><td>2</td><td>1</td><td>50.00%</td><td>6 / 1</td></tr><tr><td>花木</td><td>御翠园店</td><td>21</td><td>4</td><td>19.05%</td><td>52</td><td>7.69%</td><td>6</td><td>1/8</td><td>2/11</td><td>7</td><td>1</td><td>14.29%</td><td>5 / 0</td></tr><tr><td>花木</td><td>浦东别墅旗舰店</td><td>21</td><td>5</td><td>23.81%</td><td>64</td><td>7.81%</td><td>7</td><td>1/8</td><td>2/7</td><td>7</td><td>1</td><td>14.29%</td><td>8 / 0</td></tr><tr class="start"><td>陆家嘴</td><td>星河湾店</td><td>21</td><td>6</td><td>28.57%</td><td>129</td><td>4.65%</td><td>7</td><td class="storezero">0/8</td><td>1/11</td><td>6</td><td class="warn">0</td><td>0.00%</td><td class="highstock">9 / 1</td></tr><tr><td>陆家嘴</td><td>陆家嘴金融中心店</td><td>14</td><td>3</td><td>21.43%</td><td>78</td><td>3.85%</td><td>3</td><td class="storezero">0/8</td><td>1/11</td><td>5</td><td class="warn">0</td><td>0.00%</td><td class="highstock">10 / 2</td></tr><tr><td>陆家嘴</td><td>陆家嘴旗舰店</td><td>19</td><td>9</td><td>47.37%</td><td>96</td><td>9.38%</td><td>10</td><td>2/8</td><td>0/11</td><td>5</td><td>3</td><td>60.00%</td><td class="highstock">11 / 2</td></tr><tr><td>陆家嘴</td><td>陆家嘴滨江店</td><td>23</td><td>13</td><td>56.52%</td><td>100</td><td>13.00%</td><td>19</td><td>4/8</td><td>2/19</td><td>6</td><td>4</td><td>66.67%</td><td>5 / 0</td></tr><tr><td>陆家嘴</td><td>顶级豪宅部</td><td>25</td><td>15</td><td>60.00%</td><td>89</td><td>16.85%</td><td>20</td><td>4/10</td><td>3/10</td><td>7</td><td>6</td><td>85.71%</td><td class="highstock">7 / 1</td></tr><tr class="start"><td>徐汇</td><td>嘉御庭公馆店</td><td>10</td><td>1</td><td>10.00%</td><td>40</td><td>2.50%</td><td>1</td><td class="storezero">0/4</td><td>1/6</td><td>4</td><td class="warn">0</td><td>0.00%</td><td>2 / 0</td></tr><tr><td>徐汇</td><td>尚海湾店</td><td>12</td><td>8</td><td>66.67%</td><td>67</td><td>11.94%</td><td>12</td><td>2/8</td><td>1/10</td><td>3</td><td class="good">3</td><td>100.00%</td><td>3 / 1</td></tr><tr><td>徐汇</td><td>徐汇滨江店</td><td>19</td><td>9</td><td>47.37%</td><td>74</td><td>12.16%</td><td>17</td><td>3/8</td><td>3/12</td><td>5</td><td>2</td><td>40.00%</td><td>3 / 0</td></tr><tr class="start"><td>滨江古北</td><td>融创滨江壹号院店</td><td>20</td><td>9</td><td>45.00%</td><td>53</td><td>16.98%</td><td>16</td><td>4/8</td><td>4/12</td><td>6</td><td>3</td><td>50.00%</td><td>2 / 0</td></tr><tr><td>滨江古北</td><td>长宁古北店</td><td>6</td><td>2</td><td>33.33%</td><td>23</td><td>8.70%</td><td>2</td><td>2/8</td><td>0/5</td><td>2</td><td>1</td><td>50.00%</td><td>5 / 3</td></tr><tr class="start"><td>黄浦</td><td>黄浦滨江店</td><td>17</td><td>15</td><td>88.24%</td><td>78</td><td>19.23%</td><td>21</td><td>5/8</td><td>1/7</td><td>2</td><td class="good">4</td><td>200.00%</td><td>1 / 0</td></tr><tr><td>黄浦</td><td>新天地一店</td><td>13</td><td>8</td><td>61.54%</td><td>59</td><td>13.56%</td><td>9</td><td>2/8</td><td>2/11</td><td>2</td><td>1</td><td>50.00%</td><td class="highstock">10 / 1</td></tr><tr><td>黄浦</td><td>新天地二店</td><td>14</td><td>6</td><td>42.86%</td><td>60</td><td>10.00%</td><td>6</td><td>3/8</td><td>1/12</td><td>4</td><td>2</td><td>50.00%</td><td>7 / 0</td></tr><tr><td>黄浦</td><td>复兴香园店</td><td>23</td><td>16</td><td>69.57%</td><td>77</td><td>20.78%</td><td>24</td><td>5/8</td><td>4/12</td><td>5</td><td class="good">5</td><td>100.00%</td><td class="highstock">7 / 2</td></tr><tr class="tot"><td>全司</td><td>18 店</td><td>300</td><td>137</td><td>45.67%</td><td>1226</td><td>11.17%</td><td>190</td><td>41/142</td><td>31/182</td><td>80</td><td>38</td><td>47.50%</td><td>108 / 15</td></tr></tbody></table></div>
<div class="hint">双 TOP 列为本月已见 / 在售。红色标出门店 TOP 零覆盖，紫底标出 12 月新挂牌在售至少 9 套的门店。周净增绿色表示达标，橙色表示零。</div>
<div class="hint">来源为上海工作台 12 月 20 日在售和面见数据，12 月 21 日 22:08（上海时间）导入。周目标采用已确认的 14—20 日计划。</div>
</div></details>
<details class="d21-more"><summary><span>周净增计算依据</span><small>实见 51 套 · 本月首见 34 套 · 净增 38 套</small></summary><div class="morebody">
<div class="line"><strong>实际面见</strong><div>14—20 日实际面见 51 套、58 次。其中 34 套为 12 月首次面见，另 17 套此前已见。</div></div>
<div class="line"><strong>周净增</strong><div>13 日在售已见 99 套，20 日为 137 套。新增 38 套，退出 0 套。其中 34 套为当周首见，另 4 套首见早于 14 日，本期才进入名单，入列原因待核实。</div></div>
<div class="callout"><b>38 套净增的构成</b>　11—12 月挂牌 7 套，更早挂牌的 TOP 17 套，其他房源 14 套。按挂牌月份优先归类，重合房源只计一套。</div>
</div></details>
`,
  m2:`
<div class="d21-lead"><b>月内送礼覆盖率升至 32.12%</b><span>截至 12 月 20 日，137 套已见房源中 44 套有送礼记录，较 13 日增加 15 套。</span></div>
<div class="line"><strong>两周对比</strong><div>按 20 日在售范围回算，7—13 日实见 50 套，其中 12 套送礼。14—20 日实见 51 套，其中 14 套送礼。周内送礼按面见日期统计。</div></div>
<div class="line"><strong>节前安排</strong><div>大区 BP 与店总确认门店统一组织、组内自备、改至元旦或本次不组织。未回复的保留为待确认，并单列物料需求。</div></div>
<div class="line"><strong>拜访结果</strong><div>12 月 24—25 日核对实际面见和反馈。首见核实出售时间，复见记录条件变化，未见的补充原因和下次联系时间。</div></div>
<details class="d21-more"><summary><span>送礼覆盖与黄浦四店安排</span><small>12 月 13 日覆盖 29.29% · 提高 2.82 个百分点</small></summary><div class="morebody">
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">大区</th><th scope="col">13 日累计</th><th scope="col">20 日累计</th><th scope="col">变化</th><th scope="col">本月已见</th><th scope="col">送礼覆盖率</th></tr></thead><tbody><tr><td>花木</td><td>3</td><td>5</td><td>+2</td><td>17</td><td>29.41%</td></tr><tr><td>陆家嘴</td><td>5</td><td>10</td><td>+5</td><td>46</td><td>21.74%</td></tr><tr><td>徐汇</td><td>5</td><td>6</td><td>+1</td><td>18</td><td>33.33%</td></tr><tr><td>滨江古北</td><td>1</td><td>4</td><td>+3</td><td>11</td><td>36.36%</td></tr><tr><td>黄浦</td><td>15</td><td>19</td><td>+4</td><td>45</td><td>42.22%</td></tr><tr class="tot"><td>全司</td><td>29</td><td>44</td><td>+15</td><td>137</td><td>32.12%</td></tr></tbody></table></div>
<div class="hint">12 月 13 日共 99 套已见，29 套有送礼记录。月度变化比较两次快照，覆盖率差按未取整数据计算。每套房重复送礼只计 1 套。</div>
<h3>黄浦四店已沟通方案，分别跟进物料与邀约</h3>
<p>黄浦 BP 已向四店提供方案并建议在精品会上讨论。部分门店倾向临近节日自行准备，另有门店反映业主暂时难以约见。</p>
<div class="tablebox explain" tabindex="0"><table><thead><tr><th scope="col">门店</th><th scope="col">已反馈的进展</th><th scope="col">送礼 / 已见</th><th scope="col">节前跟进重点</th></tr></thead><tbody><tr><td>新天地一店</td><td>部分店组已启动安排</td><td>5 / 8 套</td><td>核对已约业主及首见、复见分布</td></tr><tr><td>新天地二店</td><td>已讨论圣诞送礼的适用性</td><td>0 / 6 套</td><td>确认两位经理的安排及支持需求</td></tr><tr><td>复兴香园店</td><td>经理已索取采购链接</td><td>4 / 16 套</td><td>核实下单与到货时间</td></tr><tr><td>黄浦滨江店</td><td>已沟通方案，重点跟进两套房</td><td>10 / 15 套</td><td>结合磋商进度安排拜访</td></tr></tbody></table></div>
<div class="hint">送礼 / 已见为 12 月累计套数，圣诞拜访结果以实际面见日期和反馈为准。</div>
</div></details>
`,
  m3:`
<div class="d21-lead"><b>137 套均有反馈，<em class="d21-gap">75 套</em>的具体结果待核实</b><span>按每套房的主要结果归类，45 套记录了业务信息，17 套记录了关系维护或客户反馈。</span></div>
<div class="line"><strong>复见质量</strong><div>本月面见 190 次，35 套有复见。首见以外共 53 次，占 27.89%。复见时重点核实业主对出价、带看和出售时间的态度变化。</div></div>
<details class="d21-more"><summary><span>反馈分类与复见门店</span><small>含上周 51 套房源的反馈主题</small></summary><div class="morebody">
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">主分类</th><th scope="col">套数</th><th scope="col">占已见比例</th><th scope="col">反馈内容</th></tr></thead><tbody><tr><td>业务信息</td><td>45</td><td>32.85%</td><td>出售动机 23，价格或条件 19，其他 3</td></tr><tr><td>关系维护或客户反馈</td><td>17</td><td>12.41%</td><td>已记录沟通内容</td></tr><tr><td>具体结果待明确</td><td>75</td><td>54.74%</td><td>需结合原记录或回访核对</td></tr></tbody></table></div>
<div class="hint">月度主分类按工作台规则每套取一项，供复核。其他业务信息包括钥匙或委托、看房条件、房源情况各 1 套。</div>
<div class="line"><strong>上周反馈</strong><div>14—20 日实见的 51 套中，31 套涉及价格或交易条件，10 套涉及出售动机，5 套涉及客户反馈或关系维护，7 套涉及看房条件。房况核实、其他需求均为 0 套。</div></div>
<div class="hint">周度按反馈涉及的主题统计，一套可涉及多项。提到某项内容不代表已经确认交易条件。</div>
<div class="callout"><b>黄浦滨江 12 月 18 日面见记录</b>　面谈明确了业主对过往出价的态度、价格底线和出售期限，为判断现有客户的磋商空间提供依据。记录尚未证实降价或成交。</div>
<h3>本月复见次数较多的门店</h3>
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">门店</th><th scope="col">本月已见</th><th scope="col">面见次数</th><th scope="col">有复见的房源</th><th scope="col">复见次数</th></tr></thead><tbody><tr><td>徐汇滨江店</td><td>9</td><td>17</td><td>3</td><td>8</td></tr><tr><td>复兴香园店</td><td>16</td><td>24</td><td>7</td><td>8</td></tr><tr><td>融创滨江壹号院店</td><td>9</td><td>16</td><td>6</td><td>7</td></tr><tr><td>陆家嘴滨江店</td><td>13</td><td>19</td><td>4</td><td>6</td></tr><tr><td>黄浦滨江店</td><td>15</td><td>21</td><td>4</td><td>6</td></tr><tr><td>顶级豪宅部</td><td>15</td><td>20</td><td>4</td><td>5</td></tr></tbody></table></div>
<p>徐汇滨江的 8 次复见集中在 3 套房源，复兴香园的 8 次复见涉及 7 套。前者重点核实多轮沟通后的条件变化，后者逐套确认下一步安排。</p>
</div></details>
<div class="d21-city"><div><small>城市报告 · 上海 21 店</small><b>累计送出 507 份</b><span>截至 12 月 20 日</span></div><div><small>12 月累计</small><b>236 份</b><span>累计派发 1,200 份</span></div><div><small>12 月 14—20 日</small><b>36 份</b><span>较前周减少 22 份</span></div></div>
<div class="line"><strong>物料跟进</strong><div>部分门店已借助报告约见业主，但库存不足。已向浦东别墅旗舰店调拨 10 份，项目负责人核实可调数量，BP 确认到店。</div></div>
<details class="d21-more"><summary><span>城市报告送出明细</span><small>徐汇减少 14 份 · 滨江古北增加 7 份</small></summary><div class="morebody">
<div class="tablebox cityweeks" tabindex="0"><table><thead><tr><th scope="col">送出周期</th><th scope="col">花木</th><th scope="col">陆家嘴</th><th scope="col">徐汇</th><th scope="col">滨江古北</th><th scope="col">黄浦</th><th scope="col">合计</th></tr></thead><tbody><tr><td>12/07—13</td><td>9</td><td>14</td><td>19</td><td>4</td><td>12</td><td>58</td></tr><tr><td>12/14—20</td><td>4</td><td>9</td><td>5</td><td>11</td><td>7</td><td>36</td></tr><tr><td>12 月累计</td><td>26</td><td>60</td><td>56</td><td>32</td><td>62</td><td>236</td></tr><tr><td>累计送出</td><td>71</td><td>146</td><td>103</td><td>70</td><td>117</td><td>507</td></tr></tbody></table></div>
<div class="hint">12 月 21 日 08:02 导出。累计派发 1,200 份。较 17 日版多 23 份，其中 18—20 日送出 19 份，此前日期记录相差 4 份。21 店含徐汇一店、Hmall 旗舰店及 Hmall 中心店。调拨不计送出。</div>
</div></details>
`,
  m4:`
<div class="d21-lead"><b>本周重点跟进 7 家门店</b><span>陆家嘴金融中心、星河湾同时符合两项条件。嘉御庭公馆重点突破门店 TOP 零覆盖。</span></div>
<div class="d21-matrix d21-foci"><div class="d21-mhead"><span>入选原因</span><span>涉及门店</span><span>判断依据</span></div>
<div class="d21-mrow"><div data-metric="入选原因"><b>门店 TOP 零覆盖</b><small>3 家店</small></div><div data-metric="涉及门店">陆家嘴金融中心、星河湾、嘉御庭公馆</div><div data-metric="判断依据">20 套门店 TOP 本月未见。3 店上周全盘净增均为 0 套。</div></div>
<div class="d21-mrow"><div data-metric="入选原因"><b>12 月新挂牌集中</b><small>6 家店</small></div><div data-metric="涉及门店">陆家嘴金融中心、陆家嘴旗舰、新天地一店、星河湾、顶级豪宅部、复兴香园</div><div data-metric="判断依据">59 套新挂牌中 54 套未见，占全司同类未见房源的 50%。上周仅 1 套首见。</div></div>
</div>
<div class="hint">两类门店重合 2 家，两份清单重合 2 套。按房源去重后共 72 套可选，实际贡献按全盘净增核算。</div>
<details class="d21-more"><summary><span>7 家重点店的覆盖和本周目标</span><small>12 月新挂牌在售 9 套及以上纳入重点</small></summary><div class="morebody">
<div class="tablebox focuslist" tabindex="0"><table><thead><tr><th scope="col">入选原因</th><th scope="col">门店</th><th scope="col">门店 TOP<br>本月已见 / 在售</th><th scope="col">12 月挂牌<br>在售</th><th scope="col">其中本月<br>未见</th><th scope="col">本周目标</th></tr></thead><tbody><tr><td>两项重合</td><td>陆家嘴金融中心店</td><td>0 / 8</td><td>11</td><td>10</td><td>7 套</td></tr><tr><td>两项重合</td><td>星河湾店</td><td>0 / 8</td><td>9</td><td>9</td><td>10 套</td></tr><tr><td>门店 TOP 零覆盖</td><td>嘉御庭公馆店</td><td>0 / 4</td><td>2</td><td>2</td><td>6 套</td></tr><tr><td>新挂牌集中</td><td>陆家嘴旗舰店</td><td>2 / 8</td><td>11</td><td>11</td><td>6 套</td></tr><tr><td>新挂牌集中</td><td>新天地一店</td><td>2 / 8</td><td>10</td><td>10</td><td>3 套</td></tr><tr><td>新挂牌集中</td><td>顶级豪宅部</td><td>4 / 10</td><td>9</td><td>7</td><td>6 套</td></tr><tr><td>新挂牌集中</td><td>复兴香园店</td><td>5 / 8</td><td>9</td><td>7</td><td>5 套</td></tr></tbody></table></div>
<div class="hint">按 20 日在售量更新，顶级豪宅部 9 套纳入，新天地二店 8 套转为常规跟进。本周目标是各店全盘目标。</div>
<div class="line"><strong>两项重合</strong><div>陆家嘴金融中心、星河湾本周目标合计 17 套。两店 16 套门店 TOP、19 套 12 月挂牌均未见，去重后共 33 套。优先核实两套同时符合条件的房源。</div></div>
<div class="line"><strong>门店 TOP</strong><div>嘉御庭公馆本周目标 6 套。4 套门店 TOP 均为更早挂牌，逐套核实可约时间，另有 2 套 12 月新挂牌未见。</div></div>
<div class="line"><strong>新挂牌首见</strong><div>陆家嘴旗舰、新天地一店、顶级豪宅部、复兴香园共 35 套 12 月新挂牌未见，本周目标合计 20 套。BP 分店核实选房、业主回复和实际面见。</div></div>
</div></details>
<h3>标杆观察 · 净增贡献、目标达成与环比改善</h3>
<div class="tablebox benchlite" tabindex="0"><table><thead><tr><th scope="col">门店</th><th scope="col">观察维度</th><th scope="col">截至 12 月 20 日的结果</th><th scope="col">待验证的做法或结果</th></tr></thead><tbody><tr><td>顶级豪宅部</td><td>净增量最高、改善并列第一</td><td>净增由 3 套升至 6 套，周实见 6 套均为本月首见</td><td>核实 2 套新挂牌的邀约依据及业主回复</td></tr><tr><td>黄浦滨江店</td><td>周达成率最高</td><td>净增 4 套，目标 2 套，达成 200%</td><td>结合目标基数，核实首见后的出售条件</td></tr><tr><td>陆家嘴旗舰店</td><td>净增改善并列第一</td><td>前周 0 套，上周 3 套，增加 3 套</td><td>核实 2 套首见及另 1 套入列的原因</td></tr></tbody></table></div>
<div class="hint">按 18 店周净增、周达成率、较前周净增提升套数分别取最高值，列出并列门店。单项领先的做法经 BP 核实后再分享。</div>
`,
  m5:`
<div class="d21-lead"><b>陆家嘴、花木本周目标合计 61 套</b><span>两区距各自月目标还差 56 套、41 套。陆家嘴优先突破门店 TOP 零覆盖，花木补充更早挂牌的未见房源。</span></div>
<div class="d21-matrix d21-zones"><div class="d21-mhead"><span>大区</span><span>月已见 / 目标</span><span>上周净增 / 目标</span><span>本周目标</span><span>大区 BP 协同重点</span></div>
<div class="d21-mrow"><div data-metric="大区"><b>陆家嘴</b></div><div data-metric="月已见 / 目标">46 / 102</div><div data-metric="上周净增 / 目标">13 / 29</div><div data-metric="本周目标"><b>35 套</b></div><div data-metric="大区 BP 协同重点">金融中心、星河湾各有 8 套门店 TOP 未见。</div></div>
<div class="d21-mrow"><div data-metric="大区"><b>花木</b></div><div data-metric="月已见 / 目标">17 / 58</div><div data-metric="上周净增 / 目标">4 / 18</div><div data-metric="本周目标"><b>26 套</b></div><div data-metric="大区 BP 协同重点">御翠园、浦东别墅旗舰至少补充 8 套更早挂牌房源。</div></div>
<div class="d21-mrow"><div data-metric="大区"><b>徐汇</b></div><div data-metric="月已见 / 目标">18 / 41</div><div data-metric="上周净增 / 目标">5 / 12</div><div data-metric="本周目标"><b>15 套</b></div><div data-metric="大区 BP 协同重点">嘉御庭公馆 4 套门店 TOP 均未见。</div></div>
<div class="d21-mrow"><div data-metric="大区"><b>黄浦</b></div><div data-metric="月已见 / 目标">45 / 67</div><div data-metric="上周净增 / 目标">12 / 13</div><div data-metric="本周目标"><b>14 套</b></div><div data-metric="大区 BP 协同重点">新天地一店、复兴香园共 17 套新挂牌未见。</div></div>
<div class="d21-mrow"><div data-metric="大区"><b>滨江古北</b></div><div data-metric="月已见 / 目标">11 / 26</div><div data-metric="上周净增 / 目标">4 / 8</div><div data-metric="本周目标"><b>10 套</b></div><div data-metric="大区 BP 协同重点">长宁古北 5 套未见新挂牌中有 3 套 TOP。</div></div>
</div>
<div class="hint">月度与上周进度截至 12 月 20 日。本周目标按 12 月 20 日各店月度缺口分配</div>
<details class="d21-more"><summary><span>大区新挂牌对比及逐区行动</span><small>含重点店分解与 BP 跟进事项</small></summary><div class="morebody">
<div class="tablebox regionfocus" tabindex="0"><table><thead><tr><th scope="col">大区</th><th scope="col">上周净增 / 周目标</th><th scope="col">新挂牌首见<br>12/7—13</th><th scope="col">新挂牌首见<br>12/14—20</th><th scope="col">本周重点店数</th><th scope="col">重点店本周<br>目标合计</th></tr></thead><tbody><tr><td>花木</td><td>4 / 18</td><td>1</td><td>1</td><td>—</td><td>—</td></tr><tr><td>陆家嘴</td><td>13 / 29</td><td>3</td><td>2</td><td>4</td><td>29</td></tr><tr><td>徐汇</td><td>5 / 12</td><td>2</td><td>0</td><td>1</td><td>6</td></tr><tr><td>滨江古北</td><td>4 / 8</td><td>0</td><td>1</td><td>—</td><td>—</td></tr><tr><td>黄浦</td><td>12 / 13</td><td>2</td><td>2</td><td>2</td><td>8</td></tr><tr class="tot"><td>全司</td><td>38 / 80</td><td>8</td><td>6</td><td>7</td><td>43</td></tr></tbody></table></div>
<div class="hint">新挂牌首见合并 11、12 月挂牌房源，按 20 日在售范围回算。横线表示无重点店。大区本周目标包含本区全部门店。</div>
<div class="slab"><h3><span>本月 46 / 102　本周目标 35 套</span>陆家嘴　扩大门店 TOP 覆盖</h3><p><b>重点 4 店</b>　金融中心 7 套、星河湾 10 套、陆家嘴旗舰 6 套、顶级豪宅部 6 套，合计本周目标 29 套。</p><p><b>BP 协同</b>　金融中心、星河湾各优先核实 1 套新挂牌门店 TOP。旗舰和顶级豪宅部共 18 套 12 月挂牌未见，先核实其中 3 套 TOP 的可约时间。</p></div>
<div class="slab"><h3><span>本月 17 / 58　本周目标 26 套</span>花木　补充更早挂牌的未见房源</h3><p><b>目标缺口</b>　御翠园、浦东别墅旗舰本周目标 11 套、10 套。两店 12 月新挂牌未见共 13 套，至少还需补充 8 套。</p><p><b>BP 协同</b>　御翠园结合近期客户咨询筛选 6 套以上更早挂牌的房源。浦东别墅旗舰至少补 2 套，同时确认调拨的城市报告到店。</p></div>
<div class="slab"><h3><span>本月 18 / 41　本周目标 15 套</span>徐汇　推进嘉御庭公馆门店 TOP 首见</h3><p><b>重点 1 店</b>　嘉御庭公馆本周目标 6 套。4 套门店 TOP 均未见，另有 2 套 12 月挂牌未见。</p><p><b>BP 协同</b>　核实 4 套门店 TOP 的业主回复和备选时间。徐汇滨江本周目标 6 套，至少从更早挂牌中补充 3 套。</p></div>
<div class="slab"><h3><span>本月 45 / 67　本周目标 14 套</span>黄浦　结合节日拜访扩大新挂牌首见</h3><p><b>重点 2 店</b>　新天地一店、复兴香园本周目标 3 套、5 套。前者 10 套新挂牌均未见，后者 9 套中有 7 套未见。</p><p><b>BP 协同</b>　先核实两店 3 套未见新挂牌 TOP 的业主回复和拜访时间。新天地二店上周首见 1 套 12 月挂牌房源，继续跟进其余 7 套。</p></div>
<div class="slab"><h3><span>本月 11 / 26　本周目标 10 套</span>滨江古北　扩大首见并跟进新挂牌 TOP</h3><p><b>目标缺口</b>　融创滨江壹号院本周目标 7 套，12 月新挂牌未见 2 套，至少需从更早挂牌中补充 5 套。</p><p><b>BP 协同</b>　核实更早挂牌未见 TOP 的带看反馈。长宁古北本周目标 3 套，优先核对 3 套未见新挂牌 TOP 的邀约结果。</p></div>
</div></details>
`,
  m6:`
<div class="d21-goal" id="dec21-actions">
 <div class="d21-main"><span>全司本周目标</span><strong>100 <small>套</small></strong><span>12 月 21—27 日 · 累计目标 237 套</span></div>
 <div class="d21-split"><div class="d21-split-label">区店目标分解 <small>5 个大区 · 18 家门店</small></div>
 <div class="d21-distribute" style="grid-template-columns:43fr 57fr"><div>重点 7 店 <b>43 套</b></div><div>其余 11 店 <b>57 套</b></div></div>
 <div class="d21-bar" style="grid-template-columns:43fr 57fr" aria-hidden="true"><i></i><i></i></div></div>
 </div>
<details class="d21-more" id="dec21-allocation"><summary><span>查看 5 个大区、18 家门店的本周目标</span><small>按 12 月 20 日月度缺口测算</small></summary><div class="morebody">
<h3>7 家重点店本周目标 43 套</h3>
<div class="line"><strong>两项重合</strong><div>陆家嘴金融中心、星河湾本周目标合计 17 套。</div></div>
<div class="line"><strong>仅门店 TOP 零覆盖</strong><div>嘉御庭公馆本周目标 6 套。</div></div>
<div class="line"><strong>仅新挂牌集中</strong><div>陆家嘴旗舰、新天地一店、顶级豪宅部、复兴香园本周目标合计 20 套。</div></div>
<div class="hint">紫色标出 7 家重点店。大区周目标由本区门店加总</div>
<div class="tablebox allocation" tabindex="0"><table><thead><tr><th scope="col">大区 / 门店</th><th scope="col">月目标</th><th scope="col">月已见</th><th scope="col">月缺口</th><th scope="col">本周<br>目标</th><th scope="col">12 月挂牌<br>未见</th><th scope="col">其中<br>TOP</th><th scope="col">更早挂牌<br>未见 TOP</th><th scope="col">BP 与店总协同重点</th></tr></thead><tbody><tr class="zone"><td>花木大区</td><td>58</td><td>17</td><td>41</td><td>26</td><td>26</td><td>2</td><td>51</td><td>2 店至少补充 8 套</td></tr><tr class="each"><td>仁恒河滨城店</td><td>8</td><td>3</td><td>5</td><td>3</td><td>7</td><td>1</td><td>13</td><td>优先核实新挂牌门店 TOP 的可约时间</td></tr><tr class="each"><td>碧云店</td><td>8</td><td>5</td><td>3</td><td>2</td><td>6</td><td>1</td><td>10</td><td>核实新挂牌门店 TOP 的出售期限</td></tr><tr class="each"><td>御翠园店</td><td>21</td><td>4</td><td>17</td><td>11</td><td>5</td><td>0</td><td>16</td><td>至少补 6 套，结合近期咨询邀约</td></tr><tr class="each"><td>浦东别墅旗舰店</td><td>21</td><td>5</td><td>16</td><td>10</td><td>8</td><td>0</td><td>12</td><td>至少补 2 套，核实城市报告到店</td></tr><tr class="zone"><td>陆家嘴大区</td><td>102</td><td>46</td><td>56</td><td>35</td><td>42</td><td>6</td><td>81</td><td>2 店至少补充 2 套</td></tr><tr class="each priority"><td>星河湾店</td><td>21</td><td>6</td><td>15</td><td>10</td><td>9</td><td>1</td><td>17</td><td>先约新挂牌门店 TOP，另补至少 1 套</td></tr><tr class="each priority"><td>陆家嘴金融中心店</td><td>14</td><td>3</td><td>11</td><td>7</td><td>10</td><td>2</td><td>16</td><td>先核实 1 套新挂牌门店 TOP 的回复</td></tr><tr class="each priority"><td>陆家嘴旗舰店</td><td>19</td><td>9</td><td>10</td><td>6</td><td>11</td><td>2</td><td>15</td><td>核实 2 套新挂牌户型 TOP 的约见时间</td></tr><tr class="each"><td>陆家嘴滨江店</td><td>23</td><td>13</td><td>10</td><td>6</td><td>5</td><td>0</td><td>21</td><td>至少补 1 套，核实 3 套新挂牌复见反馈</td></tr><tr class="each priority"><td>顶级豪宅部</td><td>25</td><td>15</td><td>10</td><td>6</td><td>7</td><td>1</td><td>12</td><td>从 7 套未见新挂牌中优先约门店 TOP</td></tr><tr class="zone"><td>徐汇大区</td><td>41</td><td>18</td><td>23</td><td>15</td><td>8</td><td>1</td><td>37</td><td>2 店至少补充 7 套</td></tr><tr class="each priority"><td>嘉御庭公馆店</td><td>10</td><td>1</td><td>9</td><td>6</td><td>2</td><td>0</td><td>9</td><td>逐套核实 4 套门店 TOP，另选未见房源</td></tr><tr class="each"><td>尚海湾店</td><td>12</td><td>8</td><td>4</td><td>3</td><td>3</td><td>1</td><td>14</td><td>先约 1 套新挂牌门店 TOP</td></tr><tr class="each"><td>徐汇滨江店</td><td>19</td><td>9</td><td>10</td><td>6</td><td>3</td><td>0</td><td>14</td><td>至少补 3 套，核实复见后的交易条件</td></tr><tr class="zone"><td>滨江古北大区</td><td>26</td><td>11</td><td>15</td><td>10</td><td>7</td><td>3</td><td>20</td><td>1 店至少补充 5 套</td></tr><tr class="each"><td>融创滨江壹号院店</td><td>20</td><td>9</td><td>11</td><td>7</td><td>2</td><td>0</td><td>12</td><td>至少补 5 套，核实带看与出价反馈</td></tr><tr class="each"><td>长宁古北店</td><td>6</td><td>2</td><td>4</td><td>3</td><td>5</td><td>3</td><td>8</td><td>优先核实 3 套新挂牌 TOP</td></tr><tr class="zone"><td>黄浦大区</td><td>67</td><td>45</td><td>22</td><td>14</td><td>25</td><td>3</td><td>48</td><td>核实新挂牌邀约时间</td></tr><tr class="each"><td>黄浦滨江店</td><td>17</td><td>15</td><td>2</td><td>1</td><td>1</td><td>0</td><td>9</td><td>核实剩余 1 套新挂牌的邀约条件</td></tr><tr class="each priority"><td>新天地一店</td><td>13</td><td>8</td><td>5</td><td>3</td><td>10</td><td>1</td><td>14</td><td>优先核实 1 套新挂牌户型 TOP</td></tr><tr class="each"><td>新天地二店</td><td>14</td><td>6</td><td>8</td><td>5</td><td>7</td><td>0</td><td>16</td><td>跟进 7 套新挂牌，明确业主可约时间</td></tr><tr class="each priority"><td>复兴香园店</td><td>23</td><td>16</td><td>7</td><td>5</td><td>7</td><td>2</td><td>9</td><td>核实 2 套新挂牌 TOP 的邀约进度</td></tr><tr class="sum"><td>18 店合计</td><td>294</td><td>137</td><td>157</td><td>100</td><td>108</td><td>15</td><td>237</td><td>7 店至少补充 22 套</td></tr></tbody></table></div>
<div class="hint">单位为套。18 店已分配月目标 294 套，尚差 157 套。另有 6 套待分配，全司月度缺口 163 套。按各店月度缺口占比分配本周 100 套，采用最大余数法取整。大区行为小计。</div>
<div class="callout"><b>7 家门店至少需补充 22 套更早挂牌房源。</b>按 20 日在售范围测算，即使 12 月新挂牌未见房源全部首见且没有退出，御翠园仍差 6 套、融创滨江壹号院 5 套、嘉御庭公馆 4 套、徐汇滨江 3 套、浦东别墅旗舰 2 套、星河湾和陆家嘴滨江各 1 套。</div>
<div class="hint">上述 7 店按房源缺口筛选，与专项重点 7 店仅重合星河湾、嘉御庭公馆。TOP 含门店 TOP 和户型 TOP，按房源去重。门店 TOP 首见只按门店 TOP 标签核实。</div>
</div></details>
`,
  carry:`
<h3>核心动作与责任分工</h3>
<div class="d21-matrix d21-roles"><div class="d21-mhead"><span>经营重点</span><span>项目负责人</span><span>大区 BP 与店总</span><span>建议检核标准</span></div>
<div class="d21-mrow"><div data-metric="经营重点"><b>门店 TOP 首见</b><small>3 店 · 20 套 TOP 未见</small></div><div data-metric="项目负责人">标出金融中心、星河湾各 1 套新挂牌门店 TOP，另列嘉御庭公馆 4 套门店 TOP。</div><div data-metric="大区 BP 与店总">逐套核实业主回复和可约时间，未约成时确定备选房源。</div><div data-metric="建议检核标准">每店至少首见 1 套门店 TOP。</div></div>
<div class="d21-mrow"><div data-metric="经营重点"><b>12 月新挂牌首见</b><small>6 店 · 54 套本月未见</small></div><div data-metric="项目负责人">按店标出新挂牌中的 TOP 房源。</div><div data-metric="大区 BP 与店总">只向本店同步明细，结合带看和出价反馈选房，记录已约时间或未约成原因。</div><div data-metric="建议检核标准">每店至少首见 1 套 12 月新挂牌。</div></div>
<div class="d21-mrow"><div data-metric="经营重点"><b>更早挂牌房源</b><small>7 店 · 至少缺 22 套（测算）</small></div><div data-metric="项目负责人">测算各店仅靠新挂牌仍缺的套数。</div><div data-metric="大区 BP 与店总">从未见 TOP 中筛选近期有带看、出价或明确出售期限的房源。</div><div data-metric="建议检核标准">按店核对实际净增与剩余缺口。</div></div>
<div class="d21-mrow"><div data-metric="经营重点"><b>圣诞拜访</b><small>12 月 25 日 · 关键节点</small></div><div data-metric="项目负责人">汇总需求，协调报告调拨。</div><div data-metric="大区 BP 与店总">节前明确拜访安排并确认物料到店，节后核对反馈。</div><div data-metric="建议检核标准">首见确认出售期限，复见记录交易条件变化。</div></div>
</div>
<div class="hint">两类首见可能重合，按房源去重。复见只增加次数。周净增按 12 月 27 日与 20 日的在售已见套数之差计算，扣除退出。20 日基数为 137 套，27 日累计目标为 237 套。</div>
<h3>本周关键节点</h3>
${checkpoints}
<details class="d21-more"><summary><span>各节点跟进事项与结果检核</span><small>含本周分工与汇总口径</small></summary><div class="morebody">
<div class="tablebox schedule" tabindex="0"><table><thead><tr><th scope="col">时间节点</th><th scope="col">项目负责人及大区 BP 跟进事项</th><th scope="col">检核结果</th></tr></thead><tbody><tr><td>12/21—22<br>目标确认</td><td>项目负责人按 137 套基数提供分店清单。BP 与大区负责人、店总确认区店目标和优先房源。</td><td>各店本周目标、优先邀约对象、拜访时间及支持需求。</td></tr><tr><td>12/23<br>邀约进度</td><td>BP 核对重点店已见、已约待见、未约成情况，针对未约成原因协调支持或补选房源。</td><td>各店实际净增、剩余缺口及预计可见套数，已约未见单列。</td></tr><tr><td>12/24—25<br>节日拜访</td><td>BP 核实实际面见与业主反馈。以 6 店上周一至周五首见 1 套 12 月挂牌房源为比较基准。</td><td>建议 3 店各首见至少 1 套门店 TOP，6 店各首见至少 1 套 12 月新挂牌。</td></tr><tr><td>12/27 截止<br>12/28 复盘</td><td>BP 按区核实新增与退出，项目负责人汇总 7 家重点店及其他 11 店的目标达成情况。</td><td>全司净增及缺口、两类专项首见、复见后新增的业务信息。</td></tr></tbody></table></div>
<div class="callout"><b>专项首见和全盘净增分别检核。</b>项目负责人按区汇总实际净增及目标差额，分别列示 3 店门店 TOP 覆盖、6 店新挂牌首见和重点房源复见后的条件变化。</div>
</div></details>
`,
 };
 const regionNotes={"陆家嘴大区":"<div class=\"slab\"><h3><span>本月 46 / 102　本周目标 35 套</span>陆家嘴　扩大门店 TOP 覆盖</h3><p><b>重点 4 店</b>　金融中心 7 套、星河湾 10 套、陆家嘴旗舰 6 套、顶级豪宅部 6 套，合计本周目标 29 套。</p><p><b>BP 协同</b>　金融中心、星河湾各优先核实 1 套新挂牌门店 TOP。旗舰和顶级豪宅部共 18 套 12 月挂牌未见，先核实其中 3 套 TOP 的可约时间。</p></div>","花木大区":"<div class=\"slab\"><h3><span>本月 17 / 58　本周目标 26 套</span>花木　补充更早挂牌的未见房源</h3><p><b>目标缺口</b>　御翠园、浦东别墅旗舰本周目标 11 套、10 套。两店 12 月新挂牌未见共 13 套，至少还需补充 8 套。</p><p><b>BP 协同</b>　御翠园结合近期客户咨询筛选 6 套以上更早挂牌的房源。浦东别墅旗舰至少补 2 套，同时确认调拨的城市报告到店。</p></div>","徐汇大区":"<div class=\"slab\"><h3><span>本月 18 / 41　本周目标 15 套</span>徐汇　推进嘉御庭公馆门店 TOP 首见</h3><p><b>重点 1 店</b>　嘉御庭公馆本周目标 6 套。4 套门店 TOP 均未见，另有 2 套 12 月挂牌未见。</p><p><b>BP 协同</b>　核实 4 套门店 TOP 的业主回复和备选时间。徐汇滨江本周目标 6 套，至少从更早挂牌中补充 3 套。</p></div>","黄浦大区":"<div class=\"slab\"><h3><span>本月 45 / 67　本周目标 14 套</span>黄浦　结合节日拜访扩大新挂牌首见</h3><p><b>重点 2 店</b>　新天地一店、复兴香园本周目标 3 套、5 套。前者 10 套新挂牌均未见，后者 9 套中有 7 套未见。</p><p><b>BP 协同</b>　先核实两店 3 套未见新挂牌 TOP 的业主回复和拜访时间。新天地二店上周首见 1 套 12 月挂牌房源，继续跟进其余 7 套。</p></div>","滨江古北大区":"<div class=\"slab\"><h3><span>本月 11 / 26　本周目标 10 套</span>滨江古北　扩大首见并跟进新挂牌 TOP</h3><p><b>目标缺口</b>　融创滨江壹号院本周目标 7 套，12 月新挂牌未见 2 套，至少需从更早挂牌中补充 5 套。</p><p><b>BP 协同</b>　核实更早挂牌未见 TOP 的带看反馈。长宁古北本周目标 3 套，优先核对 3 套未见新挂牌 TOP 的邀约结果。</p></div>"};
 const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const rate=(a,b)=>b>0?(100*a/b).toFixed(2)+'%':'—';
 const add=(rows,lookup)=>rows.reduce((n,r)=>n+lookup(r),0);
 const title=t=>'<h3>'+esc(t)+'</h3>';
 const line=(a,b)=>'<div class="line"><strong>'+esc(a)+'</strong><div>'+esc(b)+'</div></div>';
 const note=t=>'<div class="hint">'+esc(t)+'</div>';
 const ribbon=entries=>'<div class="ribbon">'+entries.map(([a,b,c])=>'<div><span>'+esc(a)+'</span><strong>'+esc(b)+'</strong><small>'+esc(c)+'</small></div>').join('')+'</div>';
 function table(headers,rows,style=''){
  return '<div tabindex="0" class="tablebox '+style+'"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }
 const modules=[
  ['review-progress','本月目标达成结果'],['review-gifts','面见伴手礼'],['review-quality','面见质量与业务转化'],
  ['review-highlights','标杆门店与重点提醒'],['review-regional','大区周／月复盘'],['review-company-week-plan','全司周目标及核心策略']
 ];
 function select(view){
  const region=view.region||(view.scope==='region'?view.name:''),store=view.store||view.name;
  const includes=(r,name)=>view.scope==='company'||(view.scope==='region'?r===region:view.scope==='store'&&name===store&&(!region||r===region));
  const rows=shops.filter(s=>includes(s.region,s.store));
  const city=Object.entries(reports).filter(([name,s])=>includes(s.region,name));
  return {region,store,rows,city};
 }
 function totals(rows,level,name){
  const sum=k=>add(rows,x=>x[k]),pair=k=>[0,1].map(i=>add(rows,x=>x[k][i]));
  return {_level:level,region:level==='company'?'全司':rows[0]?.region,store:level==='store'?name:'/',
   goal:level==='company'?300:sum('goal'),stock:sum('stock'),met:sum('met'),visits:sum('visits'),gifts:sum('gifts'),
   shopTop:pair('shopTop'),unitTop:pair('unitTop'),lastGoal:sum('lastGoal'),net:sum('net'),proposal:sum('proposal'),fresh:sum('fresh')};
 }
 const asText=pair=>pair.join(' / ');
 const disclosure=(heading,info,body)=>'<details class="d21-more"><summary><span>'+esc(heading)+'</span><small>'+esc(info)+'</small></summary><div class="morebody">'+body+'</div></details>';
 function company(){
  return [content.m1+content.strategy+content.stores,
   content.m2,content.m3,content.m4,content.m5,content.m6+content.carry];
 }
 function local(view){
  const {rows,city,region}=select(view),one=view.scope==='store';
  const cityRows=city.map(([name,r])=>[name,...r.counts]);
  if(cityRows.length>1)cityRows.push(['本区合计',...[0,1,2,3].map(i=>add(city,([,s])=>s.counts[i]))]);
  const cityHtml=title('城市报告 · 截至 12 月 20 日')+(city.length?table(['门店','12/7—13','12/14—20','12 月送出','累计送出'],cityRows)+note('单位为份。按实际送出日期统计，店间调拨不计送出。数据于 12 月 21 日 08:02 导出。'):note('暂无本范围城市报告记录。'));
  if(!rows.length){
   const msg=note(city.length?'本店只计入城市报告，未纳入本期在售业主面见统计。':'本范围暂无本期面见复盘记录。');
   return [msg,msg,cityHtml,msg,msg,msg];
  }
  const a=totals(rows,view.scope,view.name),zero=rows.filter(r=>!r.shopTop[0]&&r.shopTop[1]),fresh=rows.filter(r=>r.listed>=9),bench=rows.filter(r=>r.highlight),visits=rows.filter(r=>r.visitPlan);
  const progress=ribbon([['12 月目标',a.goal+' 套','月度缺口 '+(a.goal-a.met)+' 套'],['本月累计',a.met+' 套','达成 '+rate(a.met,a.goal)+' · '+a.visits+' 次'],['上周目标 '+a.lastGoal+' 套','已完成 '+a.net+' 套','上周完成 '+rate(a.net,a.lastGoal)],['本周目标',a.proposal+' 套','按 12 月 20 日缺口分配']])+
   disclosure('本月覆盖与上周净增','含双 TOP 和各店达成率',table(['门店','月目标','已见','月达成率','在售','面见率','面见次数','门店 TOP','户型 TOP','上周进度','上周达成率'],rows.map(r=>[r.store,r.goal,r.met,rate(r.met,r.goal),r.stock,rate(r.met,r.stock),r.visits,asText(r.shopTop),asText(r.unitTop),'目标'+r.lastGoal+'套，已完成'+r.net+'套',rate(r.net,r.lastGoal)]))+
   note('双 TOP 均为本月已见 / 在售，两类有重合。上周为 12 月 14—20 日。'))+
   line('上周实见',add(rows,r=>r.weekMet)+' 套、'+add(rows,r=>r.weekVisits)+' 次，本月首见 '+add(rows,r=>r.weekFirst)+' 套。周净增按 20 日与 13 日在售已见套数之差核算。')+
   title('新挂牌策略复盘')+table(['挂牌月份','12/7—13 首见','12/14—20 首见'],['11','12'].map(m=>[m+' 月',...[0,1].map(i=>add(rows,r=>r['first'+m][i])+' 套')]))+
   note('按 12 月 20 日仍在售范围回算，两周按本月首次面见日期归属。')+
   line('12 月挂牌','本月未见 '+a.fresh+' 套，其中 TOP '+add(rows,r=>r.freshTop)+' 套。结合业主出售期限和近期带看反馈，核实优先邀约房源。');
  const gifts=title('本月送礼覆盖 '+a.gifts+' / '+a.met+' 套 · '+rate(a.gifts,a.met))+table(['门店','送礼套数','已见套数','覆盖率'],rows.map(r=>[r.store,r.gifts,r.met,rate(r.gifts,r.met)]))+
   (visits.length?table(['门店','已反馈进展','节前跟进重点'],visits.map(r=>[r.store,...r.visitPlan]),'explain'):'')+
   line('节前安排','大区 BP 与店总确认统一组织、店组自备、转至元旦或本次不组织。未回复的安排标为待确认。')+line('结果检核','按实际日期核对 12 月 24—25 日拜访及业主反馈，送礼覆盖按房源去重。');
  const quality=title('本月面见 '+a.met+' 套、'+a.visits+' 次，首见以外 '+(a.visits-a.met)+' 次')+
   table(['门店','本月已见','面见次数','首见以外次数'],rows.map(r=>[r.store,r.met,r.visits,r.visits-r.met]))+
   line('月度反馈','业务信息 '+add(rows,r=>r.info)+' 套，关系维护或客户反馈 '+add(rows,r=>r.relation)+' 套，具体结果待核实 '+add(rows,r=>r.unclear)+' 套。每套按主要结果归一类。')+
   line('业务结果','首见核实业主的出售动机和时间要求，复见核实价格、带看与交易条件是否变化。')+cityHtml;
  const highlights=title('门店 TOP 与 12 月新挂牌')+table(['门店','门店 TOP 已见 / 在售','12 月挂牌未见','其中 TOP','重点依据'],rows.map(r=>[r.store,asText(r.shopTop),r.fresh,r.freshTop,r.focus||'常规跟进']))+
   note('门店 TOP 本月已见为零，或 12 月新挂牌在售达到 9 套及以上，列入本期重点。两项重合只计一次。')+
   (bench.length?title('单项表现与待核实结果')+table(['门店','观察维度','截至 12 月 20 日的结果','待验证事项'],bench.map(r=>[r.store,...r.highlight]),'benchlite')+note('按单项维度观察，尚未认定综合标杆。'):'');
  const localReview=(one?title(rows[0].store+' · 本周协同重点')+line('上周进度','净增 '+a.net+' 套，'+(a.net>a.lastGoal?'超出周目标 '+(a.net-a.lastGoal)+' 套':a.net===a.lastGoal?'达到周目标':'距周目标还差 '+(a.lastGoal-a.net)+' 套')+'。')+line('本周协同',rows[0].action):regionNotes[region]||'')+
    table(['门店','月缺口','本周目标','大区 BP 与店总协同重点'],rows.map(r=>[r.store,r.goal-r.met,r.proposal,r.action]),'allocation');
  const gap=add(rows,r=>Math.max(0,r.proposal-r.fresh));
  const plan='<div class="d21-lead"><b>12 月 21—27 日 · '+(one?'本店':'本区')+'本周目标 <span class="d21-em">'+a.proposal+' 套</span></b><span>按 12 月 20 日各店月度缺口分配</span></div>'+
   (zero.length?line('门店 TOP',zero.map(r=>r.store).join('、')+'本月门店 TOP 尚未覆盖。建议各首见至少 1 套，有新挂牌时优先核实，其他房源结合带看和出价反馈邀约。'):'')+
   (fresh.length?line('新挂牌首见',fresh.map(r=>r.store).join('、')+'的 12 月挂牌在售量达到 9 套及以上。建议每店至少首见 1 套 12 月新挂牌。'):'')+
   (gap?line('更早挂牌','按 20 日在售范围和本周目标测算，即使 12 月新挂牌全部首见且没有退出，仍至少需补充 '+gap+' 套更早挂牌房源。'):'')+
   disclosure('目标与未见房源','12 月新挂牌未见 '+a.fresh+' 套',table(['门店','本周目标','12 月挂牌未见','其中 TOP','更早挂牌未见 TOP'],rows.map(r=>[r.store,r.proposal,r.fresh,r.freshTop,r.priorTop])))+
   title('核心动作与责任分工')+
   line('项目负责人','按店提供 12 月新挂牌和 TOP 清单，协调城市报告调拨，按 20 日基数核算净增。')+
   line('大区 BP','与店总逐一确认优先邀约房源、业主回复和圣诞拜访安排。结合实际出价或带看反馈补充更早挂牌的未见房源。')+
   title('本周关键节点')+checkpoints+
   note('按 27 日与 20 日在售已见套数之差复盘净增。按房源去重，扣除退出，复见只增加次数。');
  return [progress,gifts,quality,highlights,localReview,plan];
 }
 // Use the same scope and cutoffs for copying the review, including when
 // another edition or daily progress was previously displayed.
 function blocks(view){return view.scope==='company'?company():local(view);}
 function render(view,block,extra=[]){
  const parts=blocks(view);
  return modules.map(([key,label],i)=>block(key,label,'<div class="d21">'+parts[i]+'</div>'+(extra[i]||''))).join('');
 }
 function plain(html){
  const t=document.createElement('template');t.innerHTML=html;
  for(const a of t.content.querySelectorAll('a.goto'))a.remove();
  for(const e of t.content.querySelectorAll('br'))e.replaceWith(' ');
  for(const e of t.content.querySelectorAll('td, th'))if(e.nextElementSibling)e.append(' ｜ ');
  for(const e of t.content.querySelectorAll('.line strong,.slab span,.ribbon span,.ribbon strong'))e.append('  ');
  for(const e of t.content.querySelectorAll('.d21-distribute div,.d21-split-label,.d21-mrow>div,.d21-mhead>span,.d21-city span,.d21-dates span'))if(e.nextElementSibling)e.append(' ｜ ');
  for(const e of t.content.querySelectorAll('summary>span,.d21-lead b,.d21-main span,.d21-main strong,.d21-mrow b,.d21-city small,.d21-city b,.d21-dates small,.d21-dates b'))e.append('  ');
  for(const e of t.content.querySelectorAll('summary, .d21-mhead, .d21-mrow, .d21-main, .d21-split, .d21-lead, .d21-city>div, .d21-dates>div, tr, p, h3, .line, .callout, .ribbon > div, .hint'))e.append('\n');
  return t.content.textContent.trim().replace(/\n{3,}/g,'\n\n');
 }
 function text(view){
  const parts=blocks(view);
  return ['12 月 14—20 日在售业主面见复盘 · '+view.name,'面见截至 12 月 20 日。城市报告截至 12 月 20 日。','本周执行 12 月 21—27 日',
   ...modules.map(([,label],i)=>'\n'+'一二三四五六'[i]+'、'+label+'\n'+plain(parts[i]))].join('\n');
 }
 function progress(view){
  const {rows,city}=select(view);if(!rows.length)return null;
  const overall=totals(rows,view.scope,view.name);
  const levels=[overall];
  if(view.scope==='company')for(const region of new Set(rows.map(s=>s.region)))levels.push(totals(rows.filter(s=>s.region===region),'region',region));
  if(view.scope!=='store')for(const s of rows)levels.push(totals([s],'store',s.store));
  const columns=[['region','大区'],['store','门店'],['goal','月目标'],['stock','在售套数'],['met','已见套数'],['visits','面见次数'],['gifts','送礼套数'],['shop','门店 TOP'],['unit','户型 TOP'],['lastGoal','周目标'],['net','已完成'],['week_rate','达成率'],['proposal','本周目标'],['city_report_count','累计送出（份）']].map(([key,label])=>({key,label}));
  const columnGroups=[
   {label:'12 月进展',tone:'whole',keys:['goal','stock','met','visits','gifts']},
   {label:'本月已见 / 在售',tone:'store-top',keys:['shop','unit']},
   {label:'12/14—20 · 上周实绩',tone:'target',keys:['lastGoal','net','week_rate']},
   {label:'12 月 21—27 日区店目标',tone:'unit-top',keys:['proposal']},
   {label:'城市报告',tone:'city-report',keys:['city_report_count']}
  ];
  const metrics=levels.map(r=>({...r,shop:asText(r.shopTop),unit:asText(r.unitTop),week_rate:rate(r.net,r.lastGoal),
   city_report_count:add(city.filter(([name,x])=>r._level==='company'||(r._level==='region'?r.region===x.region:name===r.store)),([,x])=>x.counts[3])}));
  const kpis=[{label:'月目标',value:overall.goal+' 套'},{label:'月累计',value:overall.met+' 套'},{label:'上周目标 '+overall.lastGoal+' 套',value:'已完成 '+overall.net+' 套'},{label:'本周目标',value:overall.proposal+' 套'}];
  return {kpis,block:{columns,columnGroups,variant:'progress',rows:metrics,reviewCutoff:'面见截至 12 月 20 日',subtitle:'城市报告截至 12 月 20 日',note:view.scope==='company'?'全司本周目标 100 套，已分配至 5 个大区、18 家门店。城市报告覆盖 21 店，面见覆盖 18 店。':'本周目标按 12 月 20 日各店月度缺口分配。城市报告按送出日期统计。'}};
 }
 function savedPlan(row,info,renderPlan){
  if(!row?.payload||row.payload.periodStart!==id||info.view?.scope!=='company')return '';
  return '<details class="weekly-review-extra"><summary>查看系统已保存的 12 月 21—27 日全司计划</summary>'+renderPlan(row,info)+'</details>';
 }
 // The December 21 publication uses the December 20 close, never a moving daily gap.
 function publicationTargets(){
  const stores=shops.map(({region,store,goal,met,proposal})=>({
   region,store,monthlyTarget:goal,monthlyMet:met,remainingGap:Math.max(0,goal-met),weeklyTarget:proposal
  }));
  const target=100,allocation={version:1,stores},calculation={monthlyTarget:294,monthlyMet:137,remainingGap:157,remainingDays:11,periodDays:7,suggestedTarget:target};
  if(!root.WBCompanyWeekPlan?.validateAllocation(allocation,target,calculation))return null;
  return {periodStart:id,periodEnd:'2026-12-27',sourceAsOf:cutoff,target,allocation,calculation};
 }
 root.WBDec21=Object.freeze({id,cutoff,reportCutoff,render,text,progress,savedPlan,publicationTargets});
})(typeof window==='object'?window:globalThis);
