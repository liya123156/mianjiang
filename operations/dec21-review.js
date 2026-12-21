/* Shanghai weekly review, 21 Dec 2026. Frozen organization aggregates only.
   The week plan and store record editors remain separate. */
(function (root) {
 'use strict';
 const id='2026-12-21', cutoff='2026-12-18', reportCutoff='2026-12-20';
 const shops=[
  {"region":"花木大区","store":"仁恒河滨城店","goal":8,"met":2,"stock":54,"visits":4,"shopTop":[2,7],"unitTop":[0,10],"lastGoal":2,"net":0,"proposal":4,"fresh":6,"freshTop":1,"priorTop":14,"gifts":2,"action":"核实 1 套新挂牌门店 TOP 邀约"},
  {"region":"花木大区","store":"碧云店","goal":8,"met":5,"stock":32,"visits":5,"shopTop":[1,8],"unitTop":[2,6],"lastGoal":2,"net":1,"proposal":2,"fresh":5,"freshTop":1,"priorTop":10,"gifts":0,"action":"核实新挂牌门店 TOP 出售期限"},
  {"region":"花木大区","store":"御翠园店","goal":21,"met":3,"stock":53,"visits":5,"shopTop":[1,8],"unitTop":[2,11],"lastGoal":7,"net":0,"proposal":11,"fresh":5,"freshTop":0,"priorTop":16,"gifts":0,"action":"至少补 6 套，核实曝光后咨询"},
  {"region":"花木大区","store":"浦东别墅旗舰店","goal":21,"met":5,"stock":62,"visits":7,"shopTop":[1,8],"unitTop":[2,7],"lastGoal":7,"net":1,"proposal":9,"fresh":6,"freshTop":0,"priorTop":12,"gifts":3,"action":"至少补 3 套，确认报告到店"},
  {"region":"陆家嘴大区","store":"星河湾店","goal":21,"met":6,"stock":130,"visits":7,"shopTop":[0,8],"unitTop":[1,11],"lastGoal":6,"net":0,"proposal":9,"fresh":9,"freshTop":1,"priorTop":17,"gifts":0,"action":"优先邀约新挂牌门店 TOP","focus":"两项重合","listed":9},
  {"region":"陆家嘴大区","store":"陆家嘴金融中心店","goal":14,"met":3,"stock":80,"visits":3,"shopTop":[0,8],"unitTop":[1,11],"lastGoal":5,"net":0,"proposal":6,"fresh":10,"freshTop":2,"priorTop":16,"gifts":0,"action":"核实 1 套新挂牌门店 TOP 回复","focus":"两项重合","listed":11},
  {"region":"陆家嘴大区","store":"陆家嘴旗舰店","goal":19,"met":9,"stock":97,"visits":10,"shopTop":[2,8],"unitTop":[0,11],"lastGoal":5,"net":3,"proposal":6,"fresh":9,"freshTop":2,"priorTop":15,"gifts":2,"action":"优先跟进 2 套新挂牌户型 TOP","focus":"挂牌量靠前","listed":9,"highlight":["较前周改善","前周净增 0 套，上周截至周五 3 套","2 套首见的邀约方式"]},
  {"region":"陆家嘴大区","store":"陆家嘴滨江店","goal":23,"met":12,"stock":101,"visits":18,"shopTop":[4,8],"unitTop":[2,19],"lastGoal":6,"net":3,"proposal":6,"fresh":5,"freshTop":0,"priorTop":21,"gifts":3,"action":"至少补 1 套，核实复见进展"},
  {"region":"陆家嘴大区","store":"顶级豪宅部","goal":25,"met":13,"stock":88,"visits":17,"shopTop":[3,10],"unitTop":[3,10],"lastGoal":7,"net":4,"proposal":7,"fresh":6,"freshTop":1,"priorTop":13,"gifts":3,"action":"至少补 1 套，复核首见邀约","highlight":["净增量最高","净增 4 套，实见 4 套均为首见","新挂牌业主的邀约过程"]},
  {"region":"徐汇大区","store":"嘉御庭公馆店","goal":10,"met":1,"stock":42,"visits":1,"shopTop":[0,5],"unitTop":[1,6],"lastGoal":4,"net":0,"proposal":5,"fresh":4,"freshTop":1,"priorTop":9,"gifts":0,"action":"优先门店 TOP，至少补 1 套","focus":"门店 TOP 零覆盖","listed":4},
  {"region":"徐汇大区","store":"尚海湾店","goal":12,"met":6,"stock":67,"visits":9,"shopTop":[2,8],"unitTop":[0,10],"lastGoal":3,"net":1,"proposal":4,"fresh":3,"freshTop":1,"priorTop":15,"gifts":1,"action":"至少补 1 套，核实买方反馈"},
  {"region":"徐汇大区","store":"徐汇滨江店","goal":19,"met":9,"stock":75,"visits":17,"shopTop":[3,8],"unitTop":[3,12],"lastGoal":5,"net":2,"proposal":6,"fresh":3,"freshTop":0,"priorTop":14,"gifts":5,"action":"至少补 3 套，跟进磋商条件"},
  {"region":"滨江古北大区","store":"融创滨江壹号院店","goal":20,"met":9,"stock":53,"visits":14,"shopTop":[4,8],"unitTop":[4,12],"lastGoal":6,"net":3,"proposal":6,"fresh":2,"freshTop":0,"priorTop":12,"gifts":3,"action":"至少补 4 套，核实陪同安排"},
  {"region":"滨江古北大区","store":"长宁古北店","goal":6,"met":1,"stock":23,"visits":1,"shopTop":[1,8],"unitTop":[0,5],"lastGoal":2,"net":0,"proposal":3,"fresh":5,"freshTop":3,"priorTop":9,"gifts":0,"action":"核对 3 套新挂牌 TOP 的回复"},
  {"region":"黄浦大区","store":"黄浦滨江店","goal":17,"met":13,"stock":78,"visits":16,"shopTop":[4,8],"unitTop":[0,7],"lastGoal":2,"net":2,"proposal":2,"fresh":1,"freshTop":0,"priorTop":11,"gifts":7,"action":"至少补 1 套，核实重点房进展","highlight":["周达成率最高","净增 2 / 2 套，户型 TOP 为 0 / 7","重点房源的磋商进展"],"visitPlan":["已沟通方案，重点跟进两套房","结合磋商进度安排拜访"]},
  {"region":"黄浦大区","store":"新天地一店","goal":13,"met":7,"stock":60,"visits":8,"shopTop":[2,8],"unitTop":[2,11],"lastGoal":2,"net":0,"proposal":4,"fresh":10,"freshTop":1,"priorTop":14,"gifts":5,"action":"核实 10 套新挂牌的已约情况","focus":"挂牌量靠前","listed":10,"visitPlan":["部分店组已启动安排","核对已约业主及首见、复见分布"]},
  {"region":"黄浦大区","store":"新天地二店","goal":14,"met":5,"stock":61,"visits":5,"shopTop":[3,8],"unitTop":[1,11],"lastGoal":4,"net":1,"proposal":5,"fresh":9,"freshTop":0,"priorTop":15,"gifts":0,"action":"核实 9 套新挂牌的节前邀约","focus":"挂牌量靠前","listed":9,"visitPlan":["已讨论圣诞送礼的适用性","确认两位经理的安排及支持需求"]},
  {"region":"黄浦大区","store":"复兴香园店","goal":23,"met":14,"stock":78,"visits":21,"shopTop":[4,8],"unitTop":[5,12],"lastGoal":5,"net":3,"proposal":5,"fresh":7,"freshTop":1,"priorTop":10,"gifts":4,"action":"核实 7 套新挂牌的约见时间","focus":"挂牌量靠前","listed":9,"visitPlan":["经理已索取采购链接","核实下单与到货时间"]}
 ];
 const reports={"仁恒河滨城店":{"region":"花木大区","counts":[1,1,4,8]},"御翠园店":{"region":"花木大区","counts":[3,0,7,10]},"浦东别墅旗舰店":{"region":"花木大区","counts":[4,2,12,48]},"碧云店":{"region":"花木大区","counts":[1,1,3,5]},"星河湾店":{"region":"陆家嘴大区","counts":[5,1,14,20]},"陆家嘴旗舰店":{"region":"陆家嘴大区","counts":[1,1,13,27]},"陆家嘴滨江店":{"region":"陆家嘴大区","counts":[7,2,18,42]},"陆家嘴金融中心店":{"region":"陆家嘴大区","counts":[0,0,2,13]},"顶级豪宅部":{"region":"陆家嘴大区","counts":[1,5,13,44]},"嘉御庭公馆店":{"region":"徐汇大区","counts":[7,1,15,22]},"尚海湾店":{"region":"徐汇大区","counts":[5,2,14,29]},"徐汇一店":{"region":"徐汇大区","counts":[6,0,18,34]},"徐汇滨江店":{"region":"徐汇大区","counts":[1,2,9,18]},"Hmall中心店":{"region":"滨江古北大区","counts":[0,0,3,9]},"Hmall旗舰店":{"region":"滨江古北大区","counts":[1,2,8,15]},"融创滨江壹号院店":{"region":"滨江古北大区","counts":[2,7,14,35]},"长宁古北店":{"region":"滨江古北大区","counts":[1,2,7,11]},"复兴香园店":{"region":"黄浦大区","counts":[5,1,17,41]},"新天地一店":{"region":"黄浦大区","counts":[0,0,2,5]},"新天地二店":{"region":"黄浦大区","counts":[0,1,2,15]},"黄浦滨江店":{"region":"黄浦大区","counts":[7,5,41,56]}};
 const checkpoints='<div class="d21-dates"><div><small>12/21—22</small><b>目标确认</b><span>复核周末基数和优先房源</span></div><div><small>12/23</small><b>邀约进度</b><span>分列已见、已约待见、未约成</span></div><div><small>12/24—25</small><b>圣诞拜访</b><span>核对两类首见与业主反馈</span></div><div><small>12/27 截止 · 28 日复盘</small><b>核算净增</b><span>按区复核新增、退出及目标差额</span></div></div>';
 const content={
  m1:`
<div class="d21-lead"><b>12 月目标完成 41%，距月目标还差 <em class="d21-gap">177 套</em></b><span>截至 12 月 18 日，月达成率低于时间进度 17.06 个百分点。</span></div>
<div class="ribbon"><div><span>本月目标</span><strong>300 套</strong><small>18 店已分配 294 套，待分配 6 套</small></div><div><span>本月进度</span><strong>123 套</strong><small>累计面见 168 次 · 在售覆盖 9.97%</small></div><div><span>上周净增 / 目标</span><strong>24 / 80 套</strong><small>截至周五完成 30%，周末待补</small></div><div><span>本周净增目标</span><strong>100 套</strong><small>12 月 21—27 日 · 进度待更新</small></div></div>
<div class="line"><strong>本周重点</strong><div>优先跟进门店 TOP 本月零面见的 3 店、12 月新挂牌集中的 6 店。两类重合 2 店，合计 7 店。<a href="#review-company-week-plan" class="goto">查看目标与分工</a></div></div>
<details class="d21-more"><summary><span>全盘与双 TOP 月度进度</span><small>门店 TOP 差 35 套 · 户型 TOP 差 46 套</small></summary><div class="morebody">
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">统计范围</th><th scope="col">在售</th><th scope="col">月目标</th><th scope="col">12/13 已见</th><th scope="col">12/18 已见</th><th scope="col">月达成率</th><th scope="col">月缺口</th></tr></thead><tbody><tr class=""><td>全盘</td><td>1,234</td><td>300</td><td>99</td><td>123</td><td>41.00%</td><td>177</td></tr><tr class=""><td>门店 TOP</td><td>142</td><td>72</td><td>31</td><td>37</td><td>51.39%</td><td>35</td></tr><tr class=""><td>户型 TOP</td><td>182</td><td>75</td><td>21</td><td>29</td><td>38.67%</td><td>46</td></tr></tbody></table></div>
<div class="hint">按在售量计算，全盘面见率 9.97%，门店 TOP 26.06%，户型 TOP 15.93%。两类 TOP 存在重合，缺口不能相加。</div>
</div></details>
`,
  strategy:`
<h3>新挂牌首见减少，覆盖门店从 6 家降至 3 家</h3>
<div class="d21-matrix d21-trends"><div class="d21-mhead"><span>观察指标</span><span>12 月 7—11 日</span><span>12 月 14—18 日</span><span>同期变化</span></div>
<div class="d21-mrow"><div data-metric="观察指标"><b>全盘实见</b><small>同一套房多次面见计 1 套</small></div><div data-metric="12 月 7—11 日">33 套</div><div data-metric="12 月 14—18 日">33 套</div><div data-metric="同期变化">持平</div></div>
<div class="d21-mrow"><div data-metric="观察指标"><b>全盘本月首见</b><small>按房源去重</small></div><div data-metric="12 月 7—11 日">27 套</div><div data-metric="12 月 14—18 日">20 套</div><div data-metric="同期变化"><em class="d21-gap">少 7 套</em></div></div>
<div class="d21-mrow"><div data-metric="观察指标"><b>11、12 月新挂牌首见</b><small>11 月、12 月挂牌各少 2 套</small></div><div data-metric="12 月 7—11 日">7 套</div><div data-metric="12 月 14—18 日">3 套</div><div data-metric="同期变化"><em class="d21-gap">少 4 套</em></div></div>
</div>
<div class="line"><strong>经营判断</strong><div>两周前五天实见套数持平，其中此前已见的房源从 6 套增至 13 套。已有店总索取清单，后续选房和邀约结果尚未核实。</div></div>
<div class="line"><strong>本周调整</strong><div>聚焦 12 月新挂牌。项目负责人标出 105 套未见房源中的 15 套 TOP，BP 与店总逐店核实选房、业主回复和约见时间。</div></div>
<details class="d21-more"><summary><span>两周同期面见对比</span><small>首见、此前已见与面见次数</small></summary><div class="morebody">
<h3>两周同期实见均为 33 套，首见减少 7 套，此前已见增加 7 套</h3>
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">同为周一至周五</th><th scope="col">实见套数</th><th scope="col">面见次数</th><th scope="col">本月首见</th><th scope="col">此前已见</th><th scope="col">复见中 TOP*</th><th scope="col">新挂牌首见</th></tr></thead><tbody><tr><td>12/07—11</td><td>33</td><td>37</td><td>27</td><td>6</td><td>4</td><td>7</td></tr><tr><td>12/14—18</td><td>33</td><td>36</td><td>20</td><td>13</td><td>10</td><td>3</td></tr></tbody></table></div>
<div class="hint">按房源去重。首见指本月首次面见，此前已见指当月在比较期前已有面见记录。* TOP 包含门店 TOP 和户型 TOP。新挂牌指 11—12 月挂牌。</div>
<h3>11 月和 12 月挂牌房源的首见量各减少 2 套</h3>
<div class="tablebox twoPeriods" tabindex="0"><table><thead><tr><th scope="col">挂牌月份</th><th scope="col">面见日期</th><th scope="col">实见套数</th><th scope="col">本月首见</th><th scope="col">此前已见</th><th scope="col">首见中 TOP</th><th scope="col">面见次数</th></tr></thead><tbody><tr><td>11 月</td><td>12/07—11</td><td>5</td><td>3</td><td>2</td><td>2</td><td>6</td></tr><tr><td>11 月</td><td>12/14—18</td><td>4</td><td>1</td><td>3</td><td>1</td><td>4</td></tr><tr><td>12 月</td><td>12/07—11</td><td>5</td><td>4</td><td>1</td><td>2</td><td>6</td></tr><tr><td>12 月</td><td>12/14—18</td><td>4</td><td>2</td><td>2</td><td>0</td><td>5</td></tr><tr class="tot"><td>合计</td><td>12/07—11</td><td>10</td><td>7</td><td>3</td><td>4</td><td>12</td></tr><tr class="tot"><td>合计</td><td>12/14—18</td><td>8</td><td>3</td><td>5</td><td>1</td><td>9</td></tr></tbody></table></div>
<div class="hint">两期均取周一至周五，以 12 月 18 日仍在售房源为限。实见套数＝本月首见＋此前已见。同一房源多次面见只增加次数。</div>
<div class="line"><strong>首见来源</strong><div>黄浦滨江首见 1 套 11 月挂牌的 TOP，顶级豪宅部、融创滨江壹号院各首见 1 套 12 月挂牌房源。3 套均有经理陪同记录。12 月新挂牌中的 TOP 首见从 2 套降至 0 套。</div></div>
<div class="line"><strong>复见情况</strong><div>上周前五天，5 套此前已见的新挂牌中，陆家嘴滨江 3 套，徐汇滨江、复兴香园各 1 套。复见的业务价值需结合业主对出价、带看安排及出售时间的反馈判断。</div></div>
<h3>6 家店集中了 51.4% 的 12 月新挂牌未见房源</h3>
<div class="tablebox stockfocus" tabindex="0"><table><thead><tr><th scope="col">门店范围</th><th scope="col">12 月挂牌在售</th><th scope="col">本月已见</th><th scope="col">本月未见</th><th scope="col">面见覆盖率</th></tr></thead><tbody><tr><td>挂牌量前 3 名（并列共 6 店）</td><td>57 套</td><td>3 套</td><td>54 套</td><td>5.3%</td></tr><tr><td>其余 12 店</td><td>61 套</td><td>10 套</td><td>51 套</td><td>16.4%</td></tr><tr class="tot"><td>全司 18 店</td><td>118 套</td><td>13 套</td><td>105 套</td><td>11.0%</td></tr></tbody></table></div>
<div class="hint">按 12 月新挂牌且仍在售套数排名，前三名为 11、10、9 套，第三名 4 店并列。6 店在 14—18 日实见 1 套 12 月新挂牌，属于复见。</div>
<div class="callout"><b>上周跟进缺口在于邀约结果未核实。</b>已有店总主动索取明细，部分门店后续选房和业主回复缺少持续跟进。现有记录无法区分尚未选定、未约成和已约待见，策略执行程度有待核实。</div>
<div class="line"><strong>结果检核</strong><div>建议 12 月 25 日按相同工作日比较 12 月新挂牌首见套数、实现首见的门店数及其中 TOP 首见套数。6 家店上周同期三项均为 0。</div></div>
</div></details>
`,
  stores:`
<details class="d21-more"><summary><span>5 个大区与 18 家门店业绩</span><small>11 店实现净增 · 7 店截至周五净增为 0</small></summary><div class="morebody">
<h3>陆家嘴净增 10 套居首，黄浦周达成率最高</h3>
<div class="tablebox frontalloc" tabindex="0"><table><thead><tr><th scope="col">大区</th><th scope="col">本月已见 / 目标</th><th scope="col">月达成率</th><th scope="col">上周净增 / 目标</th><th scope="col">上周达成率</th><th scope="col">截至周五缺口</th><th scope="col">本周建议净增</th></tr></thead><tbody><tr class=""><td>花木</td><td>15 / 58</td><td>25.9%</td><td>2 / 18</td><td>11.1%</td><td>16</td><td>26</td></tr><tr class=""><td>陆家嘴</td><td>43 / 102</td><td>42.2%</td><td>10 / 29</td><td>34.5%</td><td>19</td><td>34</td></tr><tr class=""><td>徐汇</td><td>16 / 41</td><td>39.0%</td><td>3 / 12</td><td>25.0%</td><td>9</td><td>15</td></tr><tr class=""><td>滨江古北</td><td>10 / 26</td><td>38.5%</td><td>3 / 8</td><td>37.5%</td><td>5</td><td>9</td></tr><tr class=""><td>黄浦</td><td>39 / 67</td><td>58.2%</td><td>6 / 13</td><td>46.2%</td><td>7</td><td>16</td></tr></tbody></table></div>
<p>本周建议目标按 18 店月度缺口分解，待补齐 20 日数据后与各区确认。<a class="goto" href="#review-company-week-plan">查看 18 店目标分解</a></p>
<p class="intro"><b>截至 12 月 18 日，11 店实现净增，7 店净增为 0。</b>周目标取 12 月 14—20 日已确认计划，周净增统计至 18 日。门店 TOP 本月尚无面见的 3 家店，上周前五天全盘净增也均为 0。</p>
<div class="tablebox dense" tabindex="0"><table><thead><tr><th scope="col">大区</th><th scope="col">门店</th><th scope="col">月<br>目标</th><th scope="col">月<br>已见</th><th scope="col">月达成</th><th scope="col">在售</th><th scope="col">面见率</th><th scope="col">面见<br>次数</th><th scope="col">门店<br>TOP</th><th scope="col">户型<br>TOP</th><th scope="col">周<br>目标</th><th scope="col">周<br>净增</th><th scope="col">周达成</th><th scope="col">12 月挂牌<br>未见 / TOP</th></tr></thead><tbody><tr class=""><td>花木</td><td>仁恒河滨城店</td><td>8</td><td>2</td><td>25.0%</td><td>54</td><td>3.7%</td><td>4</td><td>2/7</td><td>0/10</td><td>2</td><td class="warn">0</td><td>0.0%</td><td>6 / 1</td></tr><tr class=""><td>花木</td><td>碧云店</td><td>8</td><td>5</td><td>62.5%</td><td>32</td><td>15.6%</td><td>5</td><td>1/8</td><td>2/6</td><td>2</td><td class="">1</td><td>50.0%</td><td>5 / 1</td></tr><tr class=""><td>花木</td><td>御翠园店</td><td>21</td><td>3</td><td>14.3%</td><td>53</td><td>5.7%</td><td>5</td><td>1/8</td><td>2/11</td><td>7</td><td class="warn">0</td><td>0.0%</td><td>5 / 0</td></tr><tr class=""><td>花木</td><td>浦东别墅旗舰店</td><td>21</td><td>5</td><td>23.8%</td><td>62</td><td>8.1%</td><td>7</td><td>1/8</td><td>2/7</td><td>7</td><td class="">1</td><td>14.3%</td><td>6 / 0</td></tr><tr class="start"><td>陆家嘴</td><td>星河湾店</td><td>21</td><td>6</td><td>28.6%</td><td>130</td><td>4.6%</td><td>7</td><td class="storezero">0/8</td><td>1/11</td><td>6</td><td class="warn">0</td><td>0.0%</td><td class="highstock">9 / 1</td></tr><tr class=""><td>陆家嘴</td><td>陆家嘴金融中心店</td><td>14</td><td>3</td><td>21.4%</td><td>80</td><td>3.8%</td><td>3</td><td class="storezero">0/8</td><td>1/11</td><td>5</td><td class="warn">0</td><td>0.0%</td><td class="highstock">10 / 2</td></tr><tr class=""><td>陆家嘴</td><td>陆家嘴旗舰店</td><td>19</td><td>9</td><td>47.4%</td><td>97</td><td>9.3%</td><td>10</td><td>2/8</td><td>0/11</td><td>5</td><td class="">3</td><td>60.0%</td><td class="highstock">9 / 2</td></tr><tr class=""><td>陆家嘴</td><td>陆家嘴滨江店</td><td>23</td><td>12</td><td>52.2%</td><td>101</td><td>11.9%</td><td>18</td><td>4/8</td><td>2/19</td><td>6</td><td class="">3</td><td>50.0%</td><td>5 / 0</td></tr><tr class=""><td>陆家嘴</td><td>顶级豪宅部</td><td>25</td><td>13</td><td>52.0%</td><td>88</td><td>14.8%</td><td>17</td><td>3/10</td><td>3/10</td><td>7</td><td class="">4</td><td>57.1%</td><td>6 / 1</td></tr><tr class="start"><td>徐汇</td><td>嘉御庭公馆店</td><td>10</td><td>1</td><td>10.0%</td><td>42</td><td>2.4%</td><td>1</td><td class="storezero">0/5</td><td>1/6</td><td>4</td><td class="warn">0</td><td>0.0%</td><td>4 / 1</td></tr><tr class=""><td>徐汇</td><td>尚海湾店</td><td>12</td><td>6</td><td>50.0%</td><td>67</td><td>9.0%</td><td>9</td><td>2/8</td><td>0/10</td><td>3</td><td class="">1</td><td>33.3%</td><td>3 / 1</td></tr><tr class=""><td>徐汇</td><td>徐汇滨江店</td><td>19</td><td>9</td><td>47.4%</td><td>75</td><td>12.0%</td><td>17</td><td>3/8</td><td>3/12</td><td>5</td><td class="">2</td><td>40.0%</td><td>3 / 0</td></tr><tr class="start"><td>滨江古北</td><td>融创滨江壹号院店</td><td>20</td><td>9</td><td>45.0%</td><td>53</td><td>17.0%</td><td>14</td><td>4/8</td><td>4/12</td><td>6</td><td class="">3</td><td>50.0%</td><td>2 / 0</td></tr><tr class=""><td>滨江古北</td><td>长宁古北店</td><td>6</td><td>1</td><td>16.7%</td><td>23</td><td>4.3%</td><td>1</td><td>1/8</td><td>0/5</td><td>2</td><td class="warn">0</td><td>0.0%</td><td>5 / 3</td></tr><tr class="start"><td>黄浦</td><td>黄浦滨江店</td><td>17</td><td>13</td><td>76.5%</td><td>78</td><td>16.7%</td><td>16</td><td>4/8</td><td>0/7</td><td>2</td><td class="good">2</td><td>100.0%</td><td>1 / 0</td></tr><tr class=""><td>黄浦</td><td>新天地一店</td><td>13</td><td>7</td><td>53.8%</td><td>60</td><td>11.7%</td><td>8</td><td>2/8</td><td>2/11</td><td>2</td><td class="warn">0</td><td>0.0%</td><td class="highstock">10 / 1</td></tr><tr class=""><td>黄浦</td><td>新天地二店</td><td>14</td><td>5</td><td>35.7%</td><td>61</td><td>8.2%</td><td>5</td><td>3/8</td><td>1/11</td><td>4</td><td class="">1</td><td>25.0%</td><td class="highstock">9 / 0</td></tr><tr class=""><td>黄浦</td><td>复兴香园店</td><td>23</td><td>14</td><td>60.9%</td><td>78</td><td>17.9%</td><td>21</td><td>4/8</td><td>5/12</td><td>5</td><td class="">3</td><td>60.0%</td><td class="highstock">7 / 1</td></tr><tr class="tot"><td>全司</td><td>18 店</td><td>300</td><td>123</td><td>41%</td><td>1234</td><td>9.97%</td><td>168</td><td>37/142</td><td>29/182</td><td>80</td><td>24</td><td>30%</td><td>105 / 15</td></tr></tbody></table></div>
<div class="hint">门店及户型 TOP 均列本月已见 / 在售。红色为门店 TOP 月度零覆盖，末列紫底为 12 月挂牌量前 3 名（含并列）。周净增绿色为达标，橙色为零。全司月目标含待分配的 6 套。</div>
<div class="hint">来源　上海在售业主面见工作台 12 月 18 日数据，12 月 19 日 09:00 导入。五大区及 18 店按同一版本汇总。</div>
</div></details>
<details class="d21-more"><summary><span>周净增计算依据</span><small>实见 33 套 · 月内首见 20 套 · 净增 24 套</small></summary><div class="morebody">
<div class="line"><strong>实际面见</strong><div>按面见日期统计，14—18 日共见到 33 套。其中 20 套为 12 月首次面见，另 13 套此前已见。</div></div>
<div class="line"><strong>周目标进度</strong><div>比较 13 日与 18 日的在售已见名单，新增 24 套、退出 0 套。其中 4 套首次面见早于 14 日，进入本期名单的原因待核。</div></div>
<div class="callout"><b>24 套净增的构成</b>　11—12 月挂牌 4 套，更早挂牌的 TOP 11 套，其他房源 9 套。按挂牌月份优先归类，重合房源只计一套。</div>
</div></details>
`,
  m2:`
<div class="d21-lead"><b>月内送礼覆盖率升至 30.89%</b><span>截至 12 月 18 日，123 套已见房源中 38 套有送礼记录，较 13 日增加 9 套。</span></div>
<div class="line"><strong>同期变化</strong><div>两周前五天实见均为 33 套，其中有送礼记录的由 8 套降至 7 套。现有数据不足以判断送礼对首见的贡献。</div></div>
<div class="line"><strong>节前安排</strong><div>大区 BP 与店总确认门店统一组织、组内自备、改至元旦或本次不组织。未回复的保留为待确认，并单列物料需求。</div></div>
<div class="line"><strong>拜访结果</strong><div>12 月 24—25 日核对实际面见和反馈。首见核实出售时间，复见记录条件变化，未见的补充原因和下次联系时间。</div></div>
<details class="d21-more"><summary><span>送礼覆盖与黄浦四店安排</span><small>12 月 13 日覆盖 29.29% · 提高 1.60 个百分点</small></summary><div class="morebody">
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">大区</th><th scope="col">13 日累计</th><th scope="col">18 日累计</th><th scope="col">变化</th><th scope="col">本月已见</th><th scope="col">送礼覆盖率</th></tr></thead><tbody><tr class=""><td>花木</td><td>3</td><td>5</td><td>+2</td><td>15</td><td>33.3%</td></tr><tr class=""><td>陆家嘴</td><td>5</td><td>8</td><td>+3</td><td>43</td><td>18.6%</td></tr><tr class=""><td>徐汇</td><td>5</td><td>6</td><td>+1</td><td>16</td><td>37.5%</td></tr><tr class=""><td>滨江古北</td><td>1</td><td>3</td><td>+2</td><td>10</td><td>30.0%</td></tr><tr class=""><td>黄浦</td><td>15</td><td>16</td><td>+1</td><td>39</td><td>41.0%</td></tr><tr class="tot"><td>全司</td><td>29</td><td>38</td><td>+9</td><td>123</td><td>30.89%</td></tr></tbody></table></div>
<div class="hint">12 月 13 日共 99 套已见，29 套有送礼记录。送礼覆盖按房源去重，同一套多次送礼只计 1 套。</div>
<h3>黄浦区四店已沟通方案，组织和邀约进度存在差异</h3>
<p>黄浦 BP 已向四店提供方案并建议在精品会上讨论。部分门店倾向临近节日自行准备，另有门店反映业主暂时难以约见。两类情况分别核实物料和邀约需求。</p>
<div class="tablebox explain" tabindex="0"><table><thead><tr><th scope="col">门店</th><th scope="col">已反馈的进展</th><th scope="col">送礼 / 已见</th><th scope="col">节前跟进重点</th></tr></thead><tbody><tr><td>新天地一店</td><td>部分店组已启动安排</td><td>5 / 7 套</td><td>核对已约业主及首见、复见分布</td></tr><tr><td>新天地二店</td><td>已讨论圣诞送礼的适用性</td><td>0 / 5 套</td><td>确认两位经理的安排及支持需求</td></tr><tr><td>复兴香园店</td><td>经理已索取采购链接</td><td>4 / 14 套</td><td>核实下单与到货时间</td></tr><tr><td>黄浦滨江店</td><td>已沟通方案，重点跟进两套房</td><td>7 / 13 套</td><td>结合磋商进度安排拜访</td></tr></tbody></table></div>
<div class="hint">送礼 / 已见为 12 月累计套数，圣诞拜访结果以实际面见日期和反馈为准。</div>
</div></details>
`,
  m3:`
<div class="d21-lead"><b>123 套均有反馈，<em class="d21-gap">67 套</em>的具体结果待核实</b><span>40 套已记录出售动机、价格等业务信息，另有 16 套记录关系维护或客户反馈。</span></div>
<div class="line"><strong>复见质量</strong><div>本月共面见 168 次，29 套有复见，首见以外共 45 次，占 26.8%。重点核对业主对出价、带看和交易时间的态度变化。</div></div>
<details class="d21-more"><summary><span>反馈分类与复见门店</span><small>含黄浦滨江面谈记录</small></summary><div class="morebody">
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">主分类</th><th scope="col">套数</th><th scope="col">占已见比例</th><th scope="col">反馈内容</th></tr></thead><tbody><tr class=""><td>业务信息</td><td>40</td><td>32.5%</td><td>动机 21，价格或条件 16，其他 3</td></tr><tr class=""><td>关系维护或客户反馈沟通</td><td>16</td><td>13.0%</td><td>有沟通记录，成效仍需跟进</td></tr><tr class=""><td>具体结果待明确</td><td>67</td><td>54.5%</td><td>需结合原记录或回访核对</td></tr></tbody></table></div>
<div class="hint">123 套均有反馈文字。按工作台规则每套保留一个主分类，67 套待核实具体结果。</div>
<div class="callout"><b>黄浦滨江 12 月 18 日面见记录</b>　面谈明确了业主对过往出价的态度、价格底线和出售期限，为判断现有客户的磋商空间提供依据。记录尚未证实降价或成交。</div>
<h3>复见较集中的门店</h3>
<div class="tablebox " tabindex="0"><table><thead><tr><th scope="col">门店</th><th scope="col">本月已见</th><th scope="col">面见次数</th><th scope="col">有复见的房源</th><th scope="col">复见次数</th></tr></thead><tbody><tr class=""><td>徐汇滨江店</td><td>9</td><td>17</td><td>3</td><td>8</td></tr><tr class=""><td>复兴香园店</td><td>14</td><td>21</td><td>6</td><td>7</td></tr><tr class=""><td>融创滨江壹号院店</td><td>9</td><td>14</td><td>4</td><td>5</td></tr><tr class=""><td>黄浦滨江店</td><td>13</td><td>16</td><td>2</td><td>3</td></tr></tbody></table></div>
<p>徐汇滨江的 8 次复见集中在 3 套房源。结合前后两次反馈，逐套核实业主是否接受新的磋商条件或明确下一次约看时间。</p>
</div></details>
<div class="d21-city"><div><small>城市报告 · 上海 21 店</small><b>累计送出 507 份</b><span>截至 12 月 20 日</span></div><div><small>12 月累计</small><b>236 份</b><span>累计派发 1,200 份</span></div><div><small>12 月 14—20 日</small><b>36 份</b><span>较前周减少 22 份</span></div></div>
<div class="line"><strong>物料跟进</strong><div>部分门店已借助报告约见业主，但库存不足。已向浦东别墅旗舰店调拨 10 份，项目负责人核实可调数量，BP 确认到店。</div></div>
<details class="d21-more"><summary><span>城市报告送出明细</span><small>徐汇减少 14 份 · 滨江古北增加 7 份</small></summary><div class="morebody">
<div class="tablebox cityweeks" tabindex="0"><table><thead><tr><th scope="col">送出周期</th><th scope="col">花木</th><th scope="col">陆家嘴</th><th scope="col">徐汇</th><th scope="col">滨江古北</th><th scope="col">黄浦</th><th scope="col">合计</th></tr></thead><tbody><tr><td>12/07—13</td><td>9</td><td>14</td><td>19</td><td>4</td><td>12</td><td>58</td></tr><tr><td>12/14—20</td><td>4</td><td>9</td><td>5</td><td>11</td><td>7</td><td>36</td></tr><tr><td>12 月累计</td><td>26</td><td>60</td><td>56</td><td>32</td><td>62</td><td>236</td></tr><tr><td>累计送出</td><td>71</td><td>146</td><td>103</td><td>70</td><td>117</td><td>507</td></tr></tbody></table></div>
<div class="hint">12 月 21 日 08:02 导出。累计派发 1,200 份。较 17 日版多 23 份，其中 18—20 日送出 19 份，此前日期记录相差 4 份。21 店含徐汇一店、Hmall 旗舰店及 Hmall 中心店。调拨不计送出。</div>
</div></details>
`,
  m4:`
<div class="d21-lead"><b>本周重点跟进 7 家门店</b><span>两项都符合的陆家嘴金融中心、星河湾优先跟进。嘉御庭公馆同步推进门店 TOP 首见。</span></div>
<div class="d21-matrix d21-foci"><div class="d21-mhead"><span>入选原因</span><span>涉及门店</span><span>判断依据</span></div>
<div class="d21-mrow"><div data-metric="入选原因"><b>门店 TOP 零覆盖</b><small>3 家店</small></div><div data-metric="涉及门店">陆家嘴金融中心、星河湾、嘉御庭公馆</div><div data-metric="判断依据">21 套门店 TOP 本月未见。每店有 1 套为 12 月新挂牌。</div></div>
<div class="d21-mrow"><div data-metric="入选原因"><b>12 月新挂牌集中</b><small>6 家店</small></div><div data-metric="涉及门店">陆家嘴金融中心、星河湾、新天地一店、陆家嘴旗舰、新天地二店、复兴香园</div><div data-metric="判断依据">57 套新挂牌中有 54 套未见，占全司同类未见房源的 51.4%。上周前五天首见为 0 套。</div></div>
</div>
<div class="hint">两类门店重合 2 家。两份清单重合 2 套，去重后共 73 套可选房源，实际贡献按全盘净增核算。</div>
<details class="d21-more"><summary><span>7 家重点店的覆盖和建议目标</span><small>12 月新挂牌按在售量前三名选取，含并列</small></summary><div class="morebody">
<div class="tablebox focuslist" tabindex="0"><table><thead><tr><th scope="col">入选原因</th><th scope="col">门店</th><th scope="col">门店 TOP<br>本月已见 / 在售</th><th scope="col">12 月挂牌<br>在售</th><th scope="col">其中本月<br>未见</th><th scope="col">建议周净增</th></tr></thead><tbody><tr><td>两项重合</td><td>陆家嘴金融中心店</td><td>0 / 8</td><td>11</td><td>10</td><td>6 套</td></tr><tr><td>两项重合</td><td>星河湾店</td><td>0 / 8</td><td>9</td><td>9</td><td>9 套</td></tr><tr><td>门店 TOP 零覆盖</td><td>嘉御庭公馆店</td><td>0 / 5</td><td>4</td><td>4</td><td>5 套</td></tr><tr><td>挂牌量靠前</td><td>新天地一店</td><td>2 / 8</td><td>10</td><td>10</td><td>4 套</td></tr><tr><td>挂牌量靠前</td><td>陆家嘴旗舰店</td><td>2 / 8</td><td>9</td><td>9</td><td>6 套</td></tr><tr><td>挂牌量靠前</td><td>新天地二店</td><td>3 / 8</td><td>9</td><td>9</td><td>5 套</td></tr><tr><td>挂牌量靠前</td><td>复兴香园店</td><td>4 / 8</td><td>9</td><td>7</td><td>5 套</td></tr></tbody></table></div>
<div class="hint">12 月挂牌量靠前指当月挂牌且仍在售至少 9 套。建议周净增为本店全盘目标，分店数据待确认。</div>
<div class="line"><strong>双重重点</strong><div>陆家嘴金融中心、星河湾建议合计净增 15 套。两店未见房源中，16 套为门店 TOP，19 套为 12 月新挂牌，去重后共 33 套。优先核实两套同时符合条件的房源。</div></div>
<div class="line"><strong>门店 TOP</strong><div>嘉御庭公馆建议净增 5 套。5 套门店 TOP 中有 1 套为 12 月新挂牌，优先核实业主出售期限和约见时间，另 4 套同步评估邀约条件。</div></div>
<div class="line"><strong>新挂牌首见</strong><div>新天地一店、陆家嘴旗舰、新天地二店、复兴香园共 35 套 12 月新挂牌未见，建议合计净增 20 套。BP 分店跟进选定套数、业主回复和实际面见。</div></div>
</div></details>
<h3>标杆观察 · 净增贡献、目标达成与环比改善</h3>
<div class="tablebox benchlite" tabindex="0"><table><thead><tr><th scope="col">门店</th><th scope="col">观察维度</th><th scope="col">截至 12 月 18 日的结果</th><th scope="col">待验证的做法或结果</th></tr></thead><tbody><tr><td>顶级豪宅部</td><td>净增量最高</td><td>净增 4 套，实见 4 套均为首见</td><td>新挂牌业主的邀约过程</td></tr><tr><td>黄浦滨江店</td><td>周达成率最高</td><td>净增 2 / 2 套，户型 TOP 为 0 / 7</td><td>重点房源的磋商进展</td></tr><tr><td>陆家嘴旗舰店</td><td>较前周改善</td><td>前周净增 0 套，上周截至周五 3 套</td><td>2 套首见的邀约方式</td></tr></tbody></table></div>
<div class="hint">以上为单项表现，暂未认定综合标杆。项目负责人与协同 BP 将核实邀约依据、经理参与和业主反馈后再提炼做法。</div>
`,
  m5:`
<div class="d21-lead"><b>本周建议陆家嘴净增 34 套，花木净增 26 套</b><span>陆家嘴截至上周五净增 10 套，贡献最多。花木距月目标还差 43 套，重点补充更早挂牌的未见房源。</span></div>
<div class="d21-matrix d21-zones"><div class="d21-mhead"><span>大区</span><span>月已见 / 目标</span><span>上周净增 / 目标</span><span>本周建议净增</span><span>大区 BP 协同重点</span></div>
<div class="d21-mrow"><div data-metric="大区"><b>陆家嘴</b></div><div data-metric="月已见 / 目标">43 / 102</div><div data-metric="上周净增 / 目标">10 / 29</div><div data-metric="本周建议净增"><b>34 套</b></div><div data-metric="大区 BP 协同重点">金融中心、星河湾各有 8 套门店 TOP 未见。</div></div>
<div class="d21-mrow"><div data-metric="大区"><b>花木</b></div><div data-metric="月已见 / 目标">15 / 58</div><div data-metric="上周净增 / 目标">2 / 18</div><div data-metric="本周建议净增"><b>26 套</b></div><div data-metric="大区 BP 协同重点">御翠园、浦东别墅旗舰至少需补充 9 套更早挂牌房源。</div></div>
<div class="d21-mrow"><div data-metric="大区"><b>黄浦</b></div><div data-metric="月已见 / 目标">39 / 67</div><div data-metric="上周净增 / 目标">6 / 13</div><div data-metric="本周建议净增"><b>16 套</b></div><div data-metric="大区 BP 协同重点">新天地一店、二店及复兴香园有 26 套新挂牌未见。</div></div>
<div class="d21-mrow"><div data-metric="大区"><b>徐汇</b></div><div data-metric="月已见 / 目标">16 / 41</div><div data-metric="上周净增 / 目标">3 / 12</div><div data-metric="本周建议净增"><b>15 套</b></div><div data-metric="大区 BP 协同重点">嘉御庭公馆 5 套门店 TOP 均未见。</div></div>
<div class="d21-mrow"><div data-metric="大区"><b>滨江古北</b></div><div data-metric="月已见 / 目标">10 / 26</div><div data-metric="上周净增 / 目标">3 / 8</div><div data-metric="本周建议净增"><b>9 套</b></div><div data-metric="大区 BP 协同重点">长宁古北 5 套未见新挂牌中有 3 套 TOP。</div></div>
</div>
<div class="hint">月度与上周进度统计至 12 月 18 日。本周建议按各店月度缺口测算，待各区确认。</div>
<details class="d21-more"><summary><span>大区新挂牌对比及逐区行动</span><small>含重点店分解与 BP 跟进事项</small></summary><div class="morebody">
<div class="tablebox regionfocus" tabindex="0"><table><thead><tr><th scope="col">大区</th><th scope="col">上周净增 / 周目标</th><th scope="col">新挂牌首见<br>12/7—11</th><th scope="col">新挂牌首见<br>12/14—18</th><th scope="col">本周重点店数</th><th scope="col">重点店建议<br>净增合计</th></tr></thead><tbody><tr><td>花木</td><td>2 / 18</td><td>1</td><td>0</td><td>—</td><td>—</td></tr><tr><td>陆家嘴</td><td>10 / 29</td><td>2</td><td>1</td><td>3</td><td>21</td></tr><tr><td>徐汇</td><td>3 / 12</td><td>2</td><td>0</td><td>1</td><td>5</td></tr><tr><td>滨江古北</td><td>3 / 8</td><td>0</td><td>1</td><td>—</td><td>—</td></tr><tr><td>黄浦</td><td>6 / 13</td><td>2</td><td>1</td><td>3</td><td>14</td></tr><tr class="tot"><td>全司</td><td>24 / 80</td><td>7</td><td>3</td><td>7</td><td>40</td></tr></tbody></table></div>
<div class="hint">上周净增统计至 18 日。新挂牌首见比较 11—12 月挂牌房源同期表现。横线表示无重点店。各区建议目标含全部门店。</div>
<div class="slab"><h3><span>本月 43 / 102　建议周净增 34 套</span>陆家嘴　扩大门店 TOP 覆盖</h3><p><b>重点 3 店</b>　金融中心 6 套、星河湾 9 套、陆家嘴旗舰 6 套。前两店各有 8 套门店 TOP 本月未见。</p><p><b>BP 协同</b>　核实前两店各 1 套新挂牌门店 TOP 的邀约进度。旗舰 9 套新挂牌未见，优先跟进其中 2 套户型 TOP。另核实滨江店 3 套新挂牌复见后的条件变化。</p></div>
<div class="slab"><h3><span>本月 16 / 41　建议周净增 15 套</span>徐汇　嘉御庭公馆门店 TOP 首见</h3><p><b>重点 1 店</b>　嘉御庭公馆建议净增 5 套。5 套门店 TOP 均未见，其中 1 套为 12 月新挂牌。</p><p><b>BP 协同</b>　核实该套的业主回复，未约成时从其余 4 套中补选。徐汇滨江上周前五天实见 3 套均为 TOP，其中 2 套此前已见，重点核实磋商条件变化。</p></div>
<div class="slab"><h3><span>本月 39 / 67　建议周净增 16 套</span>黄浦　结合节日拜访扩大新挂牌首见</h3><p><b>重点 3 店</b>　新天地一店、二店及复兴香园共 26 套新挂牌未见，分别建议净增 4、5、5 套。</p><p><b>BP 协同</b>　逐店核实一店、二店共 19 套及复兴香园 7 套的邀约反馈与节前拜访时间。黄浦滨江另跟进两套重点房源的磋商条件。</p></div>
<div class="slab"><h3><span>本月 15 / 58　建议周净增 26 套</span>花木　补充更早挂牌的未见房源</h3><p><b>目标缺口</b>　上周前五天实见 3 套，11—12 月新挂牌实见为 0。御翠园、浦东别墅旗舰建议合计净增 20 套。</p><p><b>BP 协同</b>　两店 12 月挂牌未见合计 11 套，按现有房源至少需补充 9 套更早挂牌房源。结合御翠园房源曝光后收到的客户咨询，核实可用于邀约的反馈。</p></div>
<div class="slab"><h3><span>本月 10 / 26　建议周净增 9 套</span>滨江古北　扩大首见并跟进新挂牌 TOP</h3><p><b>目标缺口</b>　上周截至周五净增 3 套均来自融创滨江壹号院。长宁古北 5 套未见新挂牌中有 3 套 TOP。</p><p><b>BP 协同</b>　融创滨江壹号院建议净增 6 套，至少需从更早挂牌中补充 4 套。核实长宁古北 3 套 TOP 的邀约。</p></div>
</div></details>
`,
  m6:`
<div class="d21-goal" id="dec21-actions">
 <div class="d21-main"><span>全司本周净增目标</span><strong>100 <small>套</small></strong><span>12 月 21—27 日</span></div>
 <div class="d21-split"><div class="d21-split-label">区店建议分解 <small>待确认</small></div>
 <div class="d21-distribute"><div>重点 7 店 <b>40 套</b></div><div>其余 11 店 <b>60 套</b></div></div>
 <div class="d21-bar" aria-hidden="true"><i></i><i></i></div></div>
 </div>
<details class="d21-more" id="dec21-allocation"><summary><span>查看 5 个大区、18 家门店的建议目标</span><small>按 12 月 18 日月度缺口测算</small></summary><div class="morebody">
<h3>7 家重点店建议净增 40 套</h3>
<div class="line"><strong>两项重合</strong><div>陆家嘴金融中心、星河湾合计建议净增 15 套。</div></div>
<div class="line"><strong>仅门店 TOP 零覆盖</strong><div>嘉御庭公馆建议净增 5 套。</div></div>
<div class="line"><strong>仅新挂牌集中</strong><div>陆家嘴旗舰、新天地一店、新天地二店、复兴香园合计建议净增 20 套。</div></div>
<div class="hint">按 12 月 18 日的月度缺口测算，待补齐 20 日数据后复核。紫色标出 7 家重点店。</div>
<div class="tablebox allocation" tabindex="0"><table><thead><tr><th scope="col">大区 / 门店</th><th scope="col">月目标</th><th scope="col">月已见</th><th scope="col">月缺口</th><th scope="col">建议周<br>净增</th><th scope="col">12 月挂牌<br>未见</th><th scope="col">其中<br>TOP</th><th scope="col">更早挂牌<br>未见 TOP</th><th scope="col">BP 与店总协同重点</th></tr></thead><tbody><tr class="zone"><td>花木大区</td><td>58</td><td>15</td><td>43</td><td>26</td><td>22</td><td>2</td><td>52</td><td>4 店至少补充 9 套</td></tr><tr class="each"><td>仁恒河滨城店</td><td>8</td><td>2</td><td>6</td><td>4</td><td>6</td><td>1</td><td>14</td><td>核实 1 套新挂牌门店 TOP 邀约</td></tr><tr class="each"><td>碧云店</td><td>8</td><td>5</td><td>3</td><td>2</td><td>5</td><td>1</td><td>10</td><td>核实新挂牌门店 TOP 出售期限</td></tr><tr class="each"><td>御翠园店</td><td>21</td><td>3</td><td>18</td><td>11</td><td>5</td><td>0</td><td>16</td><td>至少补 6 套，核实曝光后咨询</td></tr><tr class="each"><td>浦东别墅旗舰店</td><td>21</td><td>5</td><td>16</td><td>9</td><td>6</td><td>0</td><td>12</td><td>至少补 3 套，确认报告到店</td></tr><tr class="zone"><td>陆家嘴大区</td><td>102</td><td>43</td><td>59</td><td>34</td><td>39</td><td>6</td><td>82</td><td>5 店至少补充 2 套</td></tr><tr class="each priority"><td>星河湾店</td><td>21</td><td>6</td><td>15</td><td>9</td><td>9</td><td>1</td><td>17</td><td>优先邀约新挂牌门店 TOP</td></tr><tr class="each priority"><td>陆家嘴金融中心店</td><td>14</td><td>3</td><td>11</td><td>6</td><td>10</td><td>2</td><td>16</td><td>核实 1 套新挂牌门店 TOP 回复</td></tr><tr class="each priority"><td>陆家嘴旗舰店</td><td>19</td><td>9</td><td>10</td><td>6</td><td>9</td><td>2</td><td>15</td><td>优先跟进 2 套新挂牌户型 TOP</td></tr><tr class="each"><td>陆家嘴滨江店</td><td>23</td><td>12</td><td>11</td><td>6</td><td>5</td><td>0</td><td>21</td><td>至少补 1 套，核实复见进展</td></tr><tr class="each"><td>顶级豪宅部</td><td>25</td><td>13</td><td>12</td><td>7</td><td>6</td><td>1</td><td>13</td><td>至少补 1 套，复核首见邀约</td></tr><tr class="zone"><td>徐汇大区</td><td>41</td><td>16</td><td>25</td><td>15</td><td>10</td><td>2</td><td>38</td><td>3 店至少补充 5 套</td></tr><tr class="each priority"><td>嘉御庭公馆店</td><td>10</td><td>1</td><td>9</td><td>5</td><td>4</td><td>1</td><td>9</td><td>优先门店 TOP，至少补 1 套</td></tr><tr class="each"><td>尚海湾店</td><td>12</td><td>6</td><td>6</td><td>4</td><td>3</td><td>1</td><td>15</td><td>至少补 1 套，核实买方反馈</td></tr><tr class="each"><td>徐汇滨江店</td><td>19</td><td>9</td><td>10</td><td>6</td><td>3</td><td>0</td><td>14</td><td>至少补 3 套，跟进磋商条件</td></tr><tr class="zone"><td>滨江古北大区</td><td>26</td><td>10</td><td>16</td><td>9</td><td>7</td><td>3</td><td>21</td><td>2 店至少补充 4 套</td></tr><tr class="each"><td>融创滨江壹号院店</td><td>20</td><td>9</td><td>11</td><td>6</td><td>2</td><td>0</td><td>12</td><td>至少补 4 套，核实陪同安排</td></tr><tr class="each"><td>长宁古北店</td><td>6</td><td>1</td><td>5</td><td>3</td><td>5</td><td>3</td><td>9</td><td>核对 3 套新挂牌 TOP 的回复</td></tr><tr class="zone"><td>黄浦大区</td><td>67</td><td>39</td><td>28</td><td>16</td><td>27</td><td>2</td><td>50</td><td>4 店至少补充 1 套</td></tr><tr class="each"><td>黄浦滨江店</td><td>17</td><td>13</td><td>4</td><td>2</td><td>1</td><td>0</td><td>11</td><td>至少补 1 套，核实重点房进展</td></tr><tr class="each priority"><td>新天地一店</td><td>13</td><td>7</td><td>6</td><td>4</td><td>10</td><td>1</td><td>14</td><td>核实 10 套新挂牌的已约情况</td></tr><tr class="each priority"><td>新天地二店</td><td>14</td><td>5</td><td>9</td><td>5</td><td>9</td><td>0</td><td>15</td><td>核实 9 套新挂牌的节前邀约</td></tr><tr class="each priority"><td>复兴香园店</td><td>23</td><td>14</td><td>9</td><td>5</td><td>7</td><td>1</td><td>10</td><td>核实 7 套新挂牌的约见时间</td></tr><tr class="sum"><td>18 店合计</td><td>294</td><td>123</td><td>171</td><td>100</td><td>105</td><td>15</td><td>243</td><td>9 店合计至少补充 21 套</td></tr></tbody></table></div>
<div class="hint">单位为套。18 店已分配 294 套，尚差 171 套。另有 6 套待分配，全司月度缺口 177 套。各店建议周目标按缺口占比分配，采用最大余数法取整。大区行为小计。</div>
<div class="callout"><b>9 家门店合计至少需补充 21 套更早挂牌房源。</b>按 18 日在售范围测算，即使 12 月新挂牌未见房源全部首见，且没有退出，部分门店仍有缺口。其中御翠园、浦东别墅旗舰、徐汇滨江、融创滨江壹号院合计缺 16 套。</div>
<div class="hint">“补充”指从更早挂牌的未见房源中争取首见。TOP 含门店 TOP 和户型 TOP，按房源去重。门店 TOP 首见仅按门店 TOP 标签核实。</div>
</div></details>
`,
  carry:`
<h3>核心动作与责任分工</h3>
<div class="d21-matrix d21-roles"><div class="d21-mhead"><span>经营重点</span><span>项目负责人</span><span>大区 BP 与店总</span><span>建议检核标准</span></div>
<div class="d21-mrow"><div data-metric="经营重点"><b>门店 TOP 首见</b><small>3 店 · 21 套 TOP 未见</small></div><div data-metric="项目负责人">标出金融中心、星河湾、嘉御庭公馆各 1 套新挂牌门店 TOP。</div><div data-metric="大区 BP 与店总">逐套核实业主回复和可约时间，未约成时确定备选房源。</div><div data-metric="建议检核标准">每店至少首见 1 套门店 TOP。</div></div>
<div class="d21-mrow"><div data-metric="经营重点"><b>12 月新挂牌首见</b><small>6 店 · 54 套本月未见</small></div><div data-metric="项目负责人">按店标出新挂牌中的 TOP 房源。</div><div data-metric="大区 BP 与店总">只向本店同步明细，结合带看和出价反馈选房，记录已约时间或未约成原因。</div><div data-metric="建议检核标准">每店至少首见 1 套 12 月新挂牌。</div></div>
<div class="d21-mrow"><div data-metric="经营重点"><b>更早挂牌房源</b><small>9 店 · 至少缺 21 套（测算）</small></div><div data-metric="项目负责人">测算各店仅靠新挂牌仍缺的套数。</div><div data-metric="大区 BP 与店总">从未见 TOP 中筛选近期有带看、出价或明确出售期限的房源。</div><div data-metric="建议检核标准">按店核对实际净增与剩余缺口。</div></div>
<div class="d21-mrow"><div data-metric="经营重点"><b>圣诞拜访</b><small>12 月 25 日 · 关键节点</small></div><div data-metric="项目负责人">汇总需求，协调报告调拨。</div><div data-metric="大区 BP 与店总">节前明确拜访安排并确认物料到店，节后核对反馈。</div><div data-metric="建议检核标准">首见确认出售期限，复见记录交易条件变化。</div></div>
</div>
<div class="hint">两类首见可能重合，按房源去重。复见只增加次数。周净增按 12 月 27 日与 20 日的在售已见套数之差计算，扣除退出。20 日基数待补。</div>
<h3>本周关键节点</h3>
${checkpoints}
<details class="d21-more"><summary><span>各节点跟进事项与结果检核</span><small>含本周分工与汇总口径</small></summary><div class="morebody">
<div class="tablebox schedule" tabindex="0"><table><thead><tr><th scope="col">时间节点</th><th scope="col">项目负责人及大区 BP 跟进事项</th><th scope="col">检核结果</th></tr></thead><tbody><tr><td>12/21—22<br>目标确认</td><td>项目负责人复核周末基数。BP 与大区负责人、店总确认区店目标和优先房源。</td><td>各店净增目标、优先邀约对象、拜访时间及支持需求。</td></tr><tr><td>12/23<br>邀约进度</td><td>BP 核对重点店已见、已约待见、未约成情况，针对未约成原因协调支持或补选房源。</td><td>各店实际净增、剩余缺口及预计可见套数，已约未见单列。</td></tr><tr><td>12/24—25<br>节日拜访</td><td>BP 核实实际面见与业主反馈。对比上周前五天 6 家重点店的 12 月新挂牌首见情况。</td><td>建议 3 店各首见至少 1 套门店 TOP，6 店各首见至少 1 套 12 月新挂牌。</td></tr><tr><td>12/27 截止<br>12/28 复盘</td><td>BP 按区核实新增与退出，项目负责人汇总 7 家重点店及其他 11 店的目标达成情况。</td><td>全司净增及缺口、两类专项首见、复见后新增的业务信息。</td></tr></tbody></table></div>
<div class="callout"><b>专项首见和全盘净增分别检核。</b>项目负责人按区汇总实际净增及目标差额，分别列示 3 店门店 TOP 覆盖、6 店新挂牌首见和重点房源复见后的条件变化。</div>
</div></details>
`,
 };
 const regionNotes={"陆家嘴大区": "<div class=\"slab\"><h3><span>本月 43 / 102　建议周净增 34 套</span>陆家嘴　扩大门店 TOP 覆盖</h3><p><b>重点 3 店</b>　金融中心 6 套、星河湾 9 套、陆家嘴旗舰 6 套。前两店各有 8 套门店 TOP 本月未见。</p><p><b>BP 协同</b>　核实前两店各 1 套新挂牌门店 TOP 的邀约进度。旗舰 9 套新挂牌未见，优先跟进其中 2 套户型 TOP。另核实滨江店 3 套新挂牌复见后的条件变化。</p></div>", "徐汇大区": "<div class=\"slab\"><h3><span>本月 16 / 41　建议周净增 15 套</span>徐汇　嘉御庭公馆门店 TOP 首见</h3><p><b>重点 1 店</b>　嘉御庭公馆建议净增 5 套。5 套门店 TOP 均未见，其中 1 套为 12 月新挂牌。</p><p><b>BP 协同</b>　核实该套的业主回复，未约成时从其余 4 套中补选。徐汇滨江上周前五天实见 3 套均为 TOP，其中 2 套此前已见，重点核实磋商条件变化。</p></div>", "黄浦大区": "<div class=\"slab\"><h3><span>本月 39 / 67　建议周净增 16 套</span>黄浦　结合节日拜访扩大新挂牌首见</h3><p><b>重点 3 店</b>　新天地一店、二店及复兴香园共 26 套新挂牌未见，分别建议净增 4、5、5 套。</p><p><b>BP 协同</b>　逐店核实一店、二店共 19 套及复兴香园 7 套的邀约反馈与节前拜访时间。黄浦滨江另跟进两套重点房源的磋商条件。</p></div>", "花木大区": "<div class=\"slab\"><h3><span>本月 15 / 58　建议周净增 26 套</span>花木　补充更早挂牌的未见房源</h3><p><b>目标缺口</b>　上周前五天实见 3 套，11—12 月新挂牌实见为 0。御翠园、浦东别墅旗舰建议合计净增 20 套。</p><p><b>BP 协同</b>　两店 12 月挂牌未见合计 11 套，按现有房源至少需补充 9 套更早挂牌房源。结合御翠园房源曝光后收到的客户咨询，核实可用于邀约的反馈。</p></div>", "滨江古北大区": "<div class=\"slab\"><h3><span>本月 10 / 26　建议周净增 9 套</span>滨江古北　扩大首见并跟进新挂牌 TOP</h3><p><b>目标缺口</b>　上周截至周五净增 3 套均来自融创滨江壹号院。长宁古北 5 套未见新挂牌中有 3 套 TOP。</p><p><b>BP 协同</b>　融创滨江壹号院建议净增 6 套，至少需从更早挂牌中补充 4 套。核实长宁古北 3 套 TOP 的邀约。</p></div>"};
 const regionWeeks={"花木大区": ["1", "0"], "陆家嘴大区": ["2", "1"], "徐汇大区": ["2", "0"], "滨江古北大区": ["0", "1"], "黄浦大区": ["2", "1"]};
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
  const progress=ribbon([['12 月目标',a.goal+' 套','月度缺口 '+(a.goal-a.met)+' 套'],['本月累计',a.met+' 套','达成 '+rate(a.met,a.goal)+' · '+a.visits+' 次'],['上周净增 / 目标',a.net+' / '+a.lastGoal+' 套','截至周五 '+rate(a.net,a.lastGoal)],['本周建议净增',a.proposal+' 套','待确认 · 进度待补']])+
   disclosure('本月覆盖与上周净增','含双 TOP 和各店达成率',table(['门店','月目标','已见','月达成率','在售','面见率','面见次数','门店 TOP','户型 TOP','上周净增 / 目标','上周达成率'],rows.map(r=>[r.store,r.goal,r.met,rate(r.met,r.goal),r.stock,rate(r.met,r.stock),r.visits,asText(r.shopTop),asText(r.unitTop),r.net+' / '+r.lastGoal,rate(r.net,r.lastGoal)]))+
   note('双 TOP 均为本月已见 / 在售，两类有重合。上周进展统计到 12 月 18 日，周末待补。'))+
   title('新挂牌策略复盘')+(!one&&regionWeeks[region]?line('同期首见','11—12 月挂牌房源在 12 月 7—11 日首见 '+regionWeeks[region][0]+' 套，14—18 日首见 '+regionWeeks[region][1]+' 套。'):'')+
   line('12 月挂牌','本月未见 '+a.fresh+' 套，其中 TOP '+add(rows,r=>r.freshTop)+' 套。结合业主出售期限和近期带看反馈，核实优先邀约房源。');
  const gifts=title('本月送礼覆盖 '+a.gifts+' / '+a.met+' 套 · '+rate(a.gifts,a.met))+table(['门店','送礼套数','已见套数','覆盖率'],rows.map(r=>[r.store,r.gifts,r.met,rate(r.gifts,r.met)]))+
   (visits.length?table(['门店','已反馈进展','节前跟进重点'],visits.map(r=>[r.store,...r.visitPlan]),'explain'):'')+
   line('节前安排','大区 BP 与店总确认统一组织、店组自备、转至元旦或本次不组织。未回复的安排标为待确认。')+line('结果检核','按实际日期核对 12 月 24—25 日拜访及业主反馈，送礼覆盖按房源去重。');
  const quality=title('本月面见 '+a.met+' 套、'+a.visits+' 次，首见以外 '+(a.visits-a.met)+' 次')+
   table(['门店','本月已见','面见次数','首见以外次数'],rows.map(r=>[r.store,r.met,r.visits,r.visits-r.met]))+
   line('业务结果','首见核实业主的出售动机和时间要求，复见核实价格、带看与交易条件是否变化。')+cityHtml;
  const highlights=title('门店 TOP 与 12 月新挂牌')+table(['门店','门店 TOP 已见 / 在售','12 月挂牌未见','其中 TOP','重点依据'],rows.map(r=>[r.store,asText(r.shopTop),r.fresh,r.freshTop,r.focus||'常规跟进']))+
   note('门店 TOP 本月已见为零，或 12 月新挂牌在售达到 9 套及以上，列入本期重点。两项重合只计一次。')+
   (bench.length?title('单项表现与待核实结果')+table(['门店','观察维度','截至周五的结果','待验证事项'],bench.map(r=>[r.store,...r.highlight]),'benchlite')+note('按单项维度观察，尚未认定综合标杆。'):'');
  const localReview=(one?title(rows[0].store+' · 本周协同重点')+line('上周进度','截至周五净增 '+a.net+' 套，距周目标 '+(a.lastGoal-a.net)+' 套。')+line('本周协同',rows[0].action):regionNotes[region]||'')+
    table(['门店','月缺口','建议周净增','大区 BP 与店总协同重点'],rows.map(r=>[r.store,r.goal-r.met,r.proposal,r.action]),'allocation');
  const gap=add(rows,r=>Math.max(0,r.proposal-r.fresh));
  const plan='<div class="d21-lead"><b>12 月 21—27 日 · '+(one?'本店':'本区')+'建议净增 <span class="d21-em">'+a.proposal+' 套</span></b><span>按 12 月 18 日月度缺口测算，待确认。20 日基数待补。</span></div>'+
   (zero.length?line('门店 TOP',zero.map(r=>r.store).join('、')+'本月门店 TOP 尚未覆盖。建议各首见至少 1 套，优先核对其中的 12 月新挂牌。'):'')+
   (fresh.length?line('新挂牌首见',fresh.map(r=>r.store).join('、')+'的 12 月挂牌量位列全司前三（含并列）。建议每店至少首见 1 套 12 月新挂牌。'):'')+
   (gap?line('更早挂牌','按 18 日在售范围和建议目标测算，即使 12 月新挂牌全部首见且没有退出，仍至少需补充 '+gap+' 套更早挂牌房源。'):'')+
   disclosure('目标与未见房源','12 月新挂牌未见 '+a.fresh+' 套',table(['门店','建议净增','12 月挂牌未见','其中 TOP','更早挂牌未见 TOP'],rows.map(r=>[r.store,r.proposal,r.fresh,r.freshTop,r.priorTop])))+
   title('核心动作与责任分工')+
   line('项目负责人','按店提供 12 月新挂牌和 TOP 清单，协调城市报告调拨，复核周末在售已见基数。')+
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
  return ['12 月 14—20 日在售业主面见复盘 · '+view.name,'面见截至 12 月 18 日，19—20 日待补。城市报告截至 12 月 20 日。','本周执行 12 月 21—27 日',
   ...modules.map(([,label],i)=>'\n'+'一二三四五六'[i]+'、'+label+'\n'+plain(parts[i]))].join('\n');
 }
 function progress(view){
  const {rows,city}=select(view);if(!rows.length)return null;
  const overall=totals(rows,view.scope,view.name);
  const levels=[overall];
  if(view.scope==='company')for(const region of new Set(rows.map(s=>s.region)))levels.push(totals(rows.filter(s=>s.region===region),'region',region));
  if(view.scope!=='store')for(const s of rows)levels.push(totals([s],'store',s.store));
  const columns=[['region','大区'],['store','门店'],['goal','月目标'],['stock','在售套数'],['met','已见套数'],['visits','面见次数'],['gifts','送礼套数'],['shop','门店 TOP'],['unit','户型 TOP'],['lastGoal','周目标'],['net','净增'],['week_rate','达成率'],['proposal','建议净增'],['city_report_count','累计送出（份）']].map(([key,label])=>({key,label}));
  const columnGroups=[
   {label:'12 月进展',tone:'whole',keys:['goal','stock','met','visits','gifts']},
   {label:'本月已见 / 在售',tone:'store-top',keys:['shop','unit']},
   {label:'12/14—20 · 截至周五',tone:'target',keys:['lastGoal','net','week_rate']},
   {label:'12/21—27 待确认',tone:'unit-top',keys:['proposal']},
   {label:'城市报告',tone:'city-report',keys:['city_report_count']}
  ];
  const metrics=levels.map(r=>({...r,shop:asText(r.shopTop),unit:asText(r.unitTop),week_rate:rate(r.net,r.lastGoal),
   city_report_count:add(city.filter(([name,x])=>r._level==='company'||(r._level==='region'?r.region===x.region:name===r.store)),([,x])=>x.counts[3])}));
  const kpis=[{label:'月目标',value:overall.goal+' 套'},{label:'月累计',value:overall.met+' 套'},{label:'上周净增',value:overall.net+' / '+overall.lastGoal+' 套'},{label:view.scope==='company'?'本周目标':'本周建议净增',value:overall.proposal+' 套'}];
  return {kpis,block:{columns,columnGroups,variant:'progress',rows:metrics,reviewCutoff:'面见截至 12 月 18 日，19—20 日待补',subtitle:'城市报告截至 12 月 20 日',note:'全司目标净增 100 套，区店分解待确认。城市报告覆盖 21 店，面见覆盖 18 店。'}};
 }
 function savedPlan(row,info,renderPlan){
  if(!row?.payload||row.payload.periodStart!==id||info.view?.scope!=='company')return '';
  return '<details class="weekly-review-extra"><summary>查看系统已保存的 12 月 21—27 日全司计划</summary>'+renderPlan(row,info)+'</details>';
 }
 root.WBDec21=Object.freeze({id,cutoff,reportCutoff,render,text,progress,savedPlan});
})(typeof window==='object'?window:globalThis);
