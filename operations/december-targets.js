/* December 2026 owner-meeting targets. Aggregates of the month-opening and November closing store snapshots. */
(function (root) {
  'use strict';
  root.WBDecemberTargets = {
    sourceDate: '2026-12-02',
    baselineDate: '2026-11-29',
    companyTarget: 300,
    status: '项目规划拆分 · 供店总共识',
    principles: [
      "以12月2日在售底表作为月初盘量，参考11月29日收官实绩，列出5个大区、18家有在售房源门店的月目标，供项目组与店总共识。",
      "月初首版以11月255套为基数，全司增加45套。首轮分配先给每店增加1套，剩余27套按各店尚可覆盖的在售套数比例分配，取整数后按余数由大到小补齐至300套。门店目标随后按店总共识更新。",
      "两类TOP分别拆分。11月低于对应12月全司覆盖率目标的门店，先争取多见1套；已达标的店保留原有覆盖套数。全司仍有差距时，优先增加同类TOP目标缺口大的门店。大区的目标和盘量均由所属门店加总，覆盖率按目标套数除以对应盘量计算。",
    ],
    stores: [
      { region: "花木大区", store: "仁恒河滨城店", stock: 60, storeTopStock: 8, unitTopStock: 10, target: 8, storeTopTarget: 3, unitTopTarget: 3 },
      { region: "花木大区", store: "碧云店", stock: 37, storeTopStock: 8, unitTopStock: 6, target: 8, storeTopTarget: 2, unitTopTarget: 3 },
      { region: "花木大区", store: "御翠园店", stock: 53, storeTopStock: 8, unitTopStock: 11, target: 21, storeTopTarget: 5, unitTopTarget: 6 },
      { region: "花木大区", store: "浦东别墅旗舰店", stock: 68, storeTopStock: 8, unitTopStock: 4, target: 21, storeTopTarget: 7, unitTopTarget: 2 },
      { region: "陆家嘴大区", store: "星河湾店", stock: 133, storeTopStock: 8, unitTopStock: 12, target: 21, storeTopTarget: 3, unitTopTarget: 4 },
      { region: "陆家嘴大区", store: "陆家嘴金融中心店", stock: 83, storeTopStock: 6, unitTopStock: 13, target: 14, storeTopTarget: 3, unitTopTarget: 3 },
      { region: "陆家嘴大区", store: "陆家嘴旗舰店", stock: 112, storeTopStock: 8, unitTopStock: 12, target: 19, storeTopTarget: 4, unitTopTarget: 5 },
      { region: "陆家嘴大区", store: "陆家嘴滨江店", stock: 100, storeTopStock: 8, unitTopStock: 20, target: 23, storeTopTarget: 5, unitTopTarget: 6 },
      { region: "陆家嘴大区", store: "顶级豪宅部", stock: 90, storeTopStock: 8, unitTopStock: 12, target: 25, storeTopTarget: 4, unitTopTarget: 6 },
      { region: "徐汇大区", store: "嘉御庭公馆店", stock: 39, storeTopStock: 5, unitTopStock: 6, target: 10, storeTopTarget: 3, unitTopTarget: 3 },
      { region: "徐汇大区", store: "尚海湾店", stock: 68, storeTopStock: 8, unitTopStock: 11, target: 12, storeTopTarget: 2, unitTopTarget: 4 },
      { region: "徐汇大区", store: "徐汇滨江店", stock: 81, storeTopStock: 8, unitTopStock: 11, target: 19, storeTopTarget: 5, unitTopTarget: 5 },
      { region: "滨江古北大区", store: "融创滨江壹号院店", stock: 53, storeTopStock: 7, unitTopStock: 13, target: 20, storeTopTarget: 6, unitTopTarget: 7 },
      { region: "滨江古北大区", store: "长宁古北店", stock: 20, storeTopStock: 8, unitTopStock: 2, target: 6, storeTopTarget: 4, unitTopTarget: 1 },
      { region: "黄浦大区", store: "黄浦滨江店", stock: 87, storeTopStock: 8, unitTopStock: 8, target: 17, storeTopTarget: 4, unitTopTarget: 3 },
      { region: "黄浦大区", store: "新天地一店", stock: 62, storeTopStock: 8, unitTopStock: 12, target: 13, storeTopTarget: 4, unitTopTarget: 3 },
      { region: "黄浦大区", store: "新天地二店", stock: 59, storeTopStock: 7, unitTopStock: 12, target: 14, storeTopTarget: 4, unitTopTarget: 4 },
      { region: "黄浦大区", store: "复兴香园店", stock: 84, storeTopStock: 8, unitTopStock: 12, target: 23, storeTopTarget: 4, unitTopTarget: 7 },
    ],
  };
})(window);
