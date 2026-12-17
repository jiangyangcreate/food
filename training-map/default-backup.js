// Default training plan + muscle scores.
// Bundled from the canonical training-map-backup JSON.
// Loaded by app.js when localStorage keys are absent (first use)
// and used as the target for "restore default".
export const DEFAULT_BACKUP = {
  format: "training-map-backup",
  version: 1,
  exportedAt: "2026-11-17T03:00:00.000Z",
  goal: {
    heightCm: 186,
    weightKg: 77,
    bfPct: 12,
    lbmKg: 67.8,
    ffmi: 19.6,
    label: "2026-12-27 减脂 · 186cm · 77kg · 体脂 12% · LBM 67.8kg · FFMI 19.6；长期 2029-12-30 古典健美仍保留"
  },
  scores: {
    ant_delt: 2, mid_delt: 2, rear_delt: 3,
    pec_u: 2, pec_s: 3, pec_l: 2, pec_min: 2,
    serr: 2, supra: 2, infra: 2, teres_min: 2,
    teres_maj: 3, subscap: 1, bi: 2, brachialis: 3,
    tri_long: 2, tri_lat: 2, tri_med: 2,
    fore_flex: 2, fore_ext: 2,
    trap_u: 3, trap_m: 4, trap_l: 2,
    lats: 3, rhomb: 4, lev_scap: 2,
    erector: 2, ql: 2, abs: 3, obl: 2, obl_int: 2, tva: 3,
    hip: 2, quads: 2, sartorius: 1, add: 2,
    gmax: 2, gmed: 3, semi: 3, bf: 3,
    gastroc_m: 3, gastroc_l: 3, soleus: 1, ta: 2
  },
  logEdits: {
    "2026-09-23#0": { w: "35kg",  r: "12", s: "4", feel: "最后3个肌肉力竭，体力还有", done: true },
    "2026-09-23#1": { w: "25kg",  r: "10", s: "4", feel: "还好，不是很累",             done: true },
    "2026-09-23#2": { w: "4kg",   r: "12", s: "4", feel: "没有5kg，只有4/6",           done: true },
    "2026-09-23#3": { w: "15kg",  r: "10", s: "4", feel: "肌肉力竭，下次15kg冲12次",   done: true },
    "2026-09-23#4": { w: "自重",  r: "10", s: "3", feel: "肌肉体力都力竭",             done: true },
    "2026-09-24#0": { w: "52.5kg", r: "15", s: "4", feel: "这是器材的最大重量；正好肌肉力竭；再进步一点可能这个器械就不适用了", done: true },
    "2026-09-24#1": { w: "40kg",   r: "15", s: "4", feel: "第3组开始最后几个需要手部辅助", done: true },
    "2026-09-24#2": { w: "—",      r: "75秒", s: "4", feel: "75秒*1 + 40秒*3", done: true },
    "2026-09-24#3": { w: "42.5kg", r: "12", s: "3", feel: "", done: true },
    "2026-09-24#4": { w: "自重",   r: "1",   s: "3", feel: "验证背部；目前能做一个标准引体。双臂下拉可以拉动80kg（自重）1次，所以想要尝试", done: true },
    "2026-09-25#0": { w: "40kg",  r: "10", s: "4", feel: "顶峰停1-2秒", done: true },
    "2026-09-25#1": { w: "65kg",  r: "6",  s: "4", feel: "顶峰收缩停1-2秒", done: true },
    "2026-09-25#2": { w: "20kg",  r: "10", s: "4", feel: "张开角度控制在90-135度，后续维持20kg，尝试放下角度在135度到180度", done: true },
    "2026-09-25#3": { w: "3kg",   r: "12", s: "3", feel: "我的肩太弱，后续稳定在5kg争取做到12个*4；另加5kg×8×1组", done: true },
    "2026-09-25#4": { w: "—",     r: "30分钟", s: "1", feel: "cardio", done: true },
    "2026-09-28#0": { w: "130kg",  r: "10", s: "4", feel: "体力和肌肉都几乎极限",           done: true },
    "2026-09-28#1": { w: "42.5kg", r: "8",  s: "4", feel: "极限了，下次可以这个重量加次数",  done: true },
    "2026-09-28#2": { w: "45kg",   r: "12", s: "4", feel: "重量适中，下次加2.5kg",          done: true },
    "2026-09-28#3": { w: "50kg",   r: "12", s: "4", feel: "重量适中，下次加2.5kg",          done: true },
    "2026-09-29#rest": { w: "—", r: "—", s: "—", feel: "聚餐休息，今日全休", done: false },
    "2026-09-30#0": { w: "自重", r: "45秒", s: "3", feel: "极限了", done: true },
    "2026-09-30#1": { w: "10kg", r: "8", s: "4", feel: "小臂从来没练过，非常薄弱", done: true },
    "2026-09-30#2": { w: "10kg", r: "15", s: "4", feel: "", done: true },
    "2026-09-30#3": { w: "35kg", r: "10", s: "4", feel: "下次试 40kg×8×4", done: true },
    "2026-09-30#4": { w: "3kg", r: "15", s: "3", feel: "", done: true },
    "2026-09-30#5": { w: "10kg", r: "10", s: "3", feel: "", done: true },
    "2026-09-30#6": { w: "40kg", r: "10", s: "3", feel: "", done: true },
    "2026-10-01#0": { w: "自重", r: "60秒", s: "4", feel: "无法去健身房，居家只做了平板支撑", done: true },
    "2026-10-02#0": { w: "40kg", r: "8", s: "4", feel: "下次尝试一组做10~12个", done: true },
    "2026-10-02#1": { w: "65kg", r: "8", s: "4", feel: "下次还是这个重量和个数，最后几个做的不标准", done: true },
    "2026-10-02#2": { w: "20kg", r: "10", s: "4", feel: "肩膀刚开始练，初期进步很明显", done: true },
    "2026-10-02#3": { w: "自重", r: "60秒", s: "2", feel: "", done: true },
    "2026-10-05#rest": { w: "—", r: "—", s: "—", feel: "周一没练", done: false },
    "2026-10-06#0": { w: "自重",   r: "8",  s: "5", feel: "", done: true },
    "2026-10-06#1": { w: "120kg",  r: "8",  s: "4", feel: "腿部保持训练，加停顿和慢速，不继续冲重量", done: true },
    "2026-10-06#2": { w: "52.5kg", r: "10", s: "4", feel: "来了新机器，下周试试57kg×8×4", done: true },
    "2026-10-06#3": { w: "45kg",   r: "10", s: "4", feel: "新最大重量", done: true },
    "2026-10-06#4": { w: "55kg",   r: "10", s: "4", feel: "引体向上最后很难拉，回到双臂下拉，减少重量，顶峰收缩拉到底", done: true },
    "2026-10-06#5": { w: "10kg",   r: "8",  s: "2", feel: "主要练小臂，悬垂举腿、引体向上也能顺便练到小臂，后面不用安排", done: true },
    "2026-10-07#0": { w: "42.5kg", r: "9",  s: "4", feel: "下次卧推试试45kg×8×4", done: true },
    "2026-10-07#1": { w: "20kg",   r: "8",  s: "4", feel: "有点肩峰撞击的感觉，减少重量到20kg，后续不设置上斜卧推。胸没力了", done: true },
    "2026-10-07#2": { w: "25kg",   r: "8",  s: "3", feel: "", done: true },
    "2026-10-07#3": { w: "5kg",    r: "10", s: "3", feel: "", done: true },
    "2026-10-07#4": { w: "自重",   r: "8",  s: "3", feel: "", done: true },
    "2026-10-07#5": { w: "自重",   r: "15", s: "3", feel: "", done: true },
    "2026-10-23#0": { w: "120kg", r: "12", s: "4", feel: "改用倒蹬，机器自重53kg，合计约173kg；屈伸更大需扶膝。下周重量不变，争取不用手扶", done: true },
    "2026-10-23#2": { w: "47.5kg", r: "12", s: "4", feel: "下次试50kg", done: true },
    "2026-10-23#3": { w: "单只10kg", r: "每边12步", s: "3", feel: "共72步，每边12步", done: true },
    "2026-10-26#0": { w: "50kg", r: "12", s: "4", feel: "末组最后1-2个接近力竭，动作略走形；下周维持50kg", done: true },
    "2026-10-26#1": { w: "50kg", r: "12", s: "4", feel: "同前，末组最后1-2个力竭；下周维持50kg", done: true },
    "2026-10-26#2": { w: "50kg", r: "12", s: "4", feel: "前两组背已疲劳，明显没力；加长组间休息，末组只做10个", done: true },
    "2026-10-26#3": { w: "40/35/25/20kg", r: "12", s: "4", feel: "降重4组；沉肩、膝盖略高于坐台、身体不晃、坐直，想象双肘相碰", done: true },
    "2026-10-27#0": { w: "42/45/50kg", r: "12/12/9", s: "4", feel: "42kg×12余力多→45kg×12×2→50kg×9（留1-2个，怕力竭）", done: true },
    "2026-10-27#1": { w: "50kg", r: "6/8", s: "4", feel: "排在卧推后；前2组6个、后2组8个", done: true },
    "2026-10-27#2": { w: "10kg", r: "12", s: "4", feel: "下周保持", done: true },
    "2026-10-27#3": { w: "单只15kg", r: "8", s: "4", feel: "下周保持", done: true },
    "2026-10-28#0": { w: "7.5kg", r: "12", s: "4", feel: "降重护肩", done: true },
    "2026-10-28#1": { w: "7.5kg", r: "12", s: "4", feel: "稳定核心，小臂低于大臂；下周保持降重护肩、动作做标准", done: true },
    "2026-10-28#2": { w: "25kg", r: "12", s: "4", feel: "肘内收", done: true },
    "2026-10-28#3": { w: "20kg", r: "12", s: "4", feel: "开肘", done: true },
    "2026-10-28#4": { w: "15kg", r: "12", s: "4", feel: "小重量更有感觉", done: true },
    "2026-10-29#0": { w: "20kg", r: "12", s: "4", feel: "这个强度合适", done: true },
    "2026-10-29#1": { w: "25kg", r: "12", s: "4", feel: "这个强度合适", done: true },
    "2026-10-29#2": { w: "单只10kg", r: "12", s: "4", feel: "提升了重量，增加了组间休息", done: true },
    "2026-10-29#3": { w: "单只7.5kg", r: "12", s: "4", feel: "", done: true },
    "2026-10-29#4": { w: "15kg", r: "12", s: "4", feel: "替代哑铃坐姿臂屈伸", done: true },
    "2026-10-30#0": { w: "120kg", r: "12", s: "4", feel: "维持120；自重53kg合计约173kg", done: true },
    "2026-10-30#1": { w: "单只20/35kg", r: "12", s: "4", feel: "史密斯+哑铃深蹲合并；20kg×12×2 → 35kg×12×2；下周挑战单只40kg×12×4", done: true },
    "2026-10-30#2": { w: "50kg", r: "12", s: "4", feel: "完成50；下周试55kg", done: true },
    "2026-10-30#3": { w: "单只10kg", r: "每边12步", s: "4", feel: "维持10kg；4组", done: true },
    "2026-10-31#0": { w: "自重", r: "100秒", s: "3", feel: "最长100秒", done: true },
    "2026-10-31#1": { w: "自重", r: "每边65秒", s: "2", feel: "最长65秒", done: true },
    "2026-10-31#5": { w: "自重", r: "30", s: "1", feel: "约40秒；接近力竭但未到，自认做不到40个", done: true },
    "2026-11-05#0": { w: "120kg", r: "12", s: "4", feel: "右手拇指受伤，避免抓握，和周五手臂对调。维持120；自重53kg合计约173kg", done: true },
    "2026-11-05#2": { w: "52.5kg", r: "12", s: "4", feel: "比上次有提高，下周维持 52.5kg", done: true },
    "2026-11-05#4": { w: "57/64kg", r: "12", s: "3+1", feel: "比上次有提高，下周维持 64kg", done: true },
    "2026-11-07#rest": { w: "—", r: "—", s: "—", feel: "养伤未练；在家休息，右手拇指养伤", done: false },
    "2026-11-09#0": { w: "65kg", r: "12", s: "4", feel: "相比第41周提升重量和次数，动作质量完全标准；换了计划之后提升很明显；充分休息。", done: true },
    "2026-11-09#1": { w: "45kg", r: "12", s: "4", feel: "提升了5kg（相对原计划/上周目标40kg）。", done: true },
    "2026-11-09#2": { w: "50kg", r: "12", s: "4", feel: "", done: true },
    "2026-11-09#3": { w: "—", r: "15分钟 / 坡度 9 / 速度 6", s: "1", feel: "", done: true },
    "2026-11-10#0": { w: "60/50kg", r: "2/8", s: "1+4", feel: "60kg×2（一组），然后 50kg×8×4。下次至少 50kg×8×4，不再按 50kg×6×4；60kg×2 已完成，可再测。矫正体态，不上斜。", done: true },
    "2026-11-10#1": { w: "55kg", r: "8", s: "4", feel: "原计划 50kg×12×4。下次至少 55kg×8×4。", done: true },
    "2026-11-10#2": { w: "每边5kg", r: "12", s: "4", feel: "本次每边5kg×12×4。下次目标仍 10kg×12×4，不因本次写法把 10kg 下调。", done: true },
    "2026-11-10#3": { w: "自重", r: "12", s: "2", feel: "体态；今天只做 12×2（计划 12×4）。下次仍 12×4。", done: true },
    "2026-11-10#4": { w: "自重", r: "12", s: "2", feel: "体态；今天只做 12×2（计划 12×4）。下次仍 12×4。", done: true },
    "2026-11-11#0": { w: "—", r: "—", s: "—", feel: "原计划有氧，实际练了肩，未记录重量", done: true },
    "2026-11-12#0": { w: "120kg", r: "12", s: "4", feel: "维持120；自重53kg合计约173kg；暂停+慢速。按计划完成，未单独记录", done: true },
    "2026-11-12#1": { w: "40kg", r: "12", s: "4", feel: "替代未完成的哑铃深蹲；躯干骨盆稳定，含杆重。按计划完成，未单独记录", done: true },
    "2026-11-12#2": { w: "52.5kg", r: "12", s: "4", feel: "维持W45。按计划完成，未单独记录", done: true },
    "2026-11-12#3": { w: "自重", r: "每边12步", s: "4", feel: "替代哑铃弓步走；少抓握。按计划完成，未单独记录", done: true },
    "2026-11-12#4": { w: "64kg", r: "12", s: "4", feel: "维持。按计划完成，未单独记录", done: true },
    "2026-11-13#0": { w: "自重", r: "90秒", s: "4", feel: "按计划完成，未单独记录", done: true },
    "2026-11-13#1": { w: "自重", r: "每边60秒", s: "3", feel: "按计划完成，未单独记录", done: true },
    "2026-11-13#2": { w: "自重", r: "15", s: "4", feel: "按计划完成，未单独记录", done: true },
    "2026-11-13#3": { w: "自重", r: "20", s: "4", feel: "按计划完成，未单独记录", done: true },
    "2026-11-13#4": { w: "自重", r: "15", s: "4", feel: "腰背链；控制幅度。按计划完成，未单独记录", done: true },
    "2026-11-13#5": { w: "—", r: "12", s: "4", feel: "器械可用则用；无则改仰卧举腿。按计划完成，未单独记录", done: true },
    "2026-11-13#6": { w: "自重", r: "12", s: "3", feel: "替代悬垂举腿，少抓握。按计划完成，未单独记录", done: true },
    "2026-11-14#rest": { w: "—", r: "—", s: "—", feel: "周六没练", done: false },
    "2026-11-15#0": { w: "自重", r: "115秒", s: "1", feel: "最好成绩，超过之前最好 100 秒", done: true },
    "2026-11-16#0": { w: "50kg", r: "12", s: "4", feel: "下周维持 50kg。", done: true },
    "2026-11-16#1": { w: "72.5/69/65kg", r: "17/8/8", s: "1+1+2", feel: "金字塔：72.5kg×17×1，69kg×8×1，65kg×8×2。高强度顶组 72.5kg×17，相对 W46 的 65kg×12×4 是新最好成绩。下周动作做标准，维持约 65–69kg。", done: true },
    "2026-11-16#2": { w: "50kg", r: "8", s: "4", feel: "做完前面高强度双臂下拉后有点没劲，次数从上周12降到8；下周保持50kg，争取回到12次。", done: true },
    "2026-11-16#3": { w: "48kg", r: "12", s: "4", feel: "相对 W46 的 45kg 增加了 3kg。下周维持 48kg。", done: true },
    "2026-11-17#0": { w: "单手5kg", r: "8", s: "4", feel: "", done: true },
    "2026-11-17#1": { w: "20kg", r: "10", s: "4", feel: "", done: true },
    "2026-11-17#2": { w: "7.5kg", r: "12", s: "4", feel: "肩部和背部经过三个动作后力量明显下滑，尤其这几天提升重量后。", done: true },
    "2026-11-18#0": { w: "57kg", r: "8", s: "4", feel: "", done: true },
    "2026-11-18#1": { w: "57kg", r: "8", s: "4", feel: "", done: true },
    "2026-11-18#2": { w: "减重/辅助21kg", r: "8", s: "2", feel: "辅助减重，不是加重。肩部和背部经过三个动作后力量明显下滑，尤其这几天提升重量后。", done: true },
    "2026-11-19#rest": { w: "—", r: "—", s: "—", feel: "太累，未练", done: false },
    "2026-11-20#rest": { w: "—", r: "—", s: "—", feel: "周五没练", done: false },
    "2026-11-21#0": { w: "20kg", r: "8", s: "4", feel: "膝盖微微内扣，不要让腰受力，直杆顺着胫骨上下；20kg拉完大腿后侧很舒服", done: true },
    "2026-11-21#1": { w: "65kg", r: "8", s: "4", feel: "用户记为大腿外展。", done: true },
    "2026-11-21#2": { w: "自重", r: "10", s: "4", feel: "", done: true },
    "2026-11-21#3": { w: "—", r: "20分钟 / 坡度 0 / 速度 9", s: "1", feel: "今天主要是提高体能以及大腿的后侧部分，让前后更加均衡", done: true },
    "2026-11-23#0": { w: "辅助/减重40kg", r: "6", s: "3", feel: "最宽握。辅助减重，不是加重。", done: true },
    "2026-11-23#1": { w: "辅助/减重20kg", r: "6", s: "3", feel: "中等握距。辅助减重，不是加重。", done: true },
    "2026-11-23#2": { w: "自重", r: "3", s: "3", feel: "正常握距。未报辅助，按自重记。", done: true },
    "2026-11-24#0": { w: "10kg", r: "8", s: "4", feel: "", done: true },
    "2026-11-24#1": { w: "10kg", r: "8", s: "4", feel: "", done: true },
    "2026-11-24#2": { w: "15kg", r: "12", s: "4", feel: "11/17 为 20kg×10×4，本次 15kg×12×4。用户感受有进步，这是个人感受，不是本次重量高于上次。", done: true },
    "2026-11-24#3": { w: "单手5kg", r: "8", s: "4", feel: "", done: true },
    "2026-11-24#4": { w: "22.5kg", r: "12", s: "4", feel: "用户感受：肩部的各个动作相比之前同动作都有所上升，虽然重量不大，但考虑到是肩部，算是正常的进步。此为个人感受，不是各重量都加重。", done: true },
    "2026-11-25#0": { w: "—", r: "20分钟 / 平均配速 6:22/公里", s: "1", feel: "今天是有氧。机器显示 228千卡、平均步速 06:22 分钟/公里。坡度未记录。由配速换算约 9.4km/h。", done: true },
    "2026-11-27#0": { w: "50kg", r: "8", s: "2", feel: "", done: true },
    "2026-11-27#1": { w: "120kg", r: "12", s: "2", feel: "", done: true },
    "2026-11-27#2": { w: "70kg", r: "12", s: "3", feel: "", done: true },
    "2026-11-30#rest": { w: "—", r: "—", s: "—", feel: "因感冒休息一天", done: false },
    "2026-12-01#rest": { w: "—", r: "—", s: "—", feel: "因感冒休息一天", done: false },
    "2026-12-02#0": { w: "60/55kg", r: "4/6", s: "1+2", feel: "60kg×4×1；55kg×6×2", done: true },
    "2026-12-02#1": { w: "55kg", r: "7", s: "4", feel: "", done: true },
    "2026-12-02#2": { w: "单边7.5kg", r: "8", s: "4", feel: "", done: true },
    "2026-12-04#0": { w: "70/77/84/91kg", r: "12/12/8/4", s: "1+1+1+1", feel: "70kg×12；77kg×12；84kg×8；91kg×4", done: true },
    "2026-12-04#1": { w: "67.5/70/72.5/75kg", r: "12/12/10/6", s: "1+1+1+1", feel: "67.5kg×12；70kg×12；72.5kg×10；75kg×6", done: true },
    "2026-12-04#2": { w: "40kg", r: "8", s: "2", feel: "", done: true },
    "2026-12-04#3": { w: "30kg", r: "12", s: "1", feel: "时间不够回去上班", done: true },
    "2026-12-05#0": { w: "自重", r: "2分钟", s: "1", feel: "", done: true },
    "2026-12-05#1": { w: "55kg", r: "10/9/7", s: "3", feel: "55kg×10、9、7", done: true },
    "2026-12-05#2": { w: "单边10kg", r: "10", s: "4", feel: "", done: true },
    "2026-12-14#0": { w: "55kg", r: "8", s: "3", feel: "今天做到 8 个；重量未改，仍 55kg。", done: true },
    "2026-12-14#1": { w: "57.5kg", r: "8", s: "4", feel: "今天重量提到 57.5kg；次数组数未改，仍 8×4。", done: true },
    "2026-12-14#2": { w: "30kg", r: "12", s: "4", feel: "今天实力推改为 30kg×12×4。", done: true },
    "2026-12-14#3": { w: "10kg", r: "12/12/10/10", s: "4", feel: "今天的开合飞鸟做了两组十二个两组十个；重量未改，仍 10kg。", done: true },
    "2026-12-15#0": { w: "72.5kg", r: "10", s: "4", feel: "下周每组保10冲12", done: true },
    "2026-12-15#1": { w: "55kg", r: "8", s: "4", feel: "用户记为划船。组数写错，更正为 4 组。下周维持55kg，保8冲12个每组。", done: true },
    "2026-12-15#2": { w: "55kg", r: "12", s: "4", feel: "下周维持55kg，保持12个每组", done: true },
    "2026-12-15#3": { w: "减重40kg", r: "8", s: "2", feel: "引体向上_最宽距。辅助减重，不是加重。", done: true },
    "2026-12-17#0": { w: "自重", r: "10", s: "4", feel: "按计划完成。11/21 做过", done: true },
    "2026-12-17#1": { w: "自重", r: "120秒", s: "3", feel: "今天 120 秒；组数未说，仍按计划 3 组。", done: true },
    "2026-12-17#2": { w: "20kg", r: "12", s: "4", feel: "按计划完成。按直杆绳索弯举实练 20kg×12×4，当时觉得强度合适", done: true },
    "2026-12-17#3": { w: "15kg", r: "12", s: "4", feel: "按计划完成。按实练 15kg×12×4；20kg 只出现在计划里还没练过，不跳", done: true }
  },
  plan: {
    planVersion: 2,
    weekMondays: ["2026-08-31","2026-09-07","2026-09-14","2026-09-21","2026-09-28","2026-10-05","2026-10-12","2026-10-19","2026-10-26","2026-11-02","2026-11-09","2026-11-16","2026-11-23","2026-11-30","2026-12-07","2026-12-14","2026-12-21"],
    weekNos: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52],
    weeks: [
      // ── W36 ─────────────────────────────────────────────────────
      {
        week: 36, note: "",
        days: [
          { theme: "—", kind: "rest", exercises: [] },
          { theme: "—", kind: "rest", exercises: [] },
          { theme: "—", kind: "rest", exercises: [] },
          {
            theme: "推", kind: "normal",
            exercises: [
              { name: "卧推",       w: "30kg",  r: "8",  s: "4", feel: "", done: false },
              { name: "机械推胸",   w: "20kg",  r: "15", s: "4", feel: "", done: false },
              { name: "俯卧撑",     w: "自重",  r: "8",  s: "4", feel: "", done: false },
              { name: "绳索臂屈伸", w: "10kg",  r: "15", s: "4", feel: "", done: false }
            ]
          },
          {
            theme: "腿", kind: "normal",
            exercises: [
              { name: "山羊挺身", w: "自重",    r: "15", s: "4", feel: "", done: false },
              { name: "坐式蹬腿", w: "110kg",   r: "12", s: "4", feel: "", done: false },
              { name: "腿屈伸",   w: "40kg",    r: "12", s: "4", feel: "", done: false },
              { name: "腿弯举",   w: "40–45kg", r: "12", s: "4", feel: "", done: false }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W37 ─────────────────────────────────────────────────────
      {
        week: 37, note: "",
        days: [
          {
            theme: "腿", kind: "normal",
            exercises: [
              { name: "坐式蹬腿", w: "110kg", r: "12", s: "4", feel: "", done: false },
              { name: "腿屈伸",   w: "40kg",  r: "12", s: "4", feel: "", done: false },
              { name: "腿弯举",   w: "45kg",  r: "12", s: "4", feel: "", done: false },
              { name: "提踵",     w: "自重",  r: "20", s: "4", feel: "", done: false }
            ]
          },
          {
            theme: "拉", kind: "normal",
            exercises: [
              { name: "高位下拉",  w: "25kg",     r: "12", s: "4", feel: "", done: false },
              { name: "二头弯举",  w: "15kg",     r: "12", s: "4", feel: "", done: false },
              { name: "反向飞鸟",  w: "2.5–10kg", r: "15", s: "4", feel: "", done: false },
              { name: "双臂下拉",  w: "40kg",     r: "10", s: "4", feel: "", done: false }
            ]
          },
          {
            theme: "有氧", kind: "normal",
            exercises: [
              { name: "椭圆机", w: "—", r: "20分钟", s: "1", feel: "", done: false }
            ]
          },
          {
            theme: "推", kind: "normal",
            exercises: [
              { name: "卧推",     w: "30kg", r: "10",   s: "4",   feel: "停顿2秒", done: false },
              { name: "机械推胸", w: "20–30kg", r: "10–15", s: "4", feel: "",     done: false },
              { name: "俯卧撑",   w: "自重", r: "10",   s: "3+1", feel: "含斜板", done: false },
              { name: "臂屈伸",   w: "10kg", r: "12",   s: "4",   feel: "",       done: false }
            ]
          },
          {
            theme: "腿", kind: "normal",
            exercises: [
              { name: "坐式蹬腿",   w: "120kg", r: "12", s: "4", feel: "", done: false },
              { name: "内收",       w: "20kg",  r: "12", s: "4", feel: "", done: false },
              { name: "反向山羊挺身", w: "自重", r: "12", s: "4", feel: "", done: false },
              { name: "提踵",       w: "30kg",  r: "15", s: "4", feel: "", done: false }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W38 ─────────────────────────────────────────────────────
      {
        week: 38, note: "",
        days: [
          {
            theme: "腿", kind: "normal",
            exercises: [
              { name: "坐式蹬腿",  w: "120kg", r: "12", s: "4", feel: "", done: false },
              { name: "内收",      w: "20kg",  r: "15", s: "4", feel: "", done: false },
              { name: "山羊挺身",  w: "自重",  r: "15", s: "4", feel: "", done: false },
              { name: "坐姿收腹",  w: "25kg",  r: "10", s: "2", feel: "", done: false },
              { name: "坐姿收腹",  w: "40kg",  r: "8",  s: "2", feel: "", done: false }
            ]
          },
          {
            theme: "拉 / 有氧", kind: "normal",
            exercises: [
              { name: "高位下拉", w: "25kg",  r: "15",       s: "4", feel: "", done: false },
              { name: "双臂下拉", w: "60kg",  r: "4",        s: "4", feel: "", done: false },
              { name: "悬垂",     w: "自重",  r: "25秒",     s: "2", feel: "", done: false },
              { name: "跑步",     w: "—",     r: "4km / 30分钟", s: "1", feel: "", done: false }
            ]
          },
          {
            theme: "有氧", kind: "normal",
            exercises: [
              { name: "慢跑", w: "—",    r: "20分钟", s: "1", feel: "", done: false },
              { name: "悬垂", w: "自重", r: "30秒",   s: "4", feel: "", done: false }
            ]
          },
          { theme: "体检休息", kind: "deload", exercises: [] },
          { theme: "体检休息", kind: "rest",   exercises: [] },
          { theme: "—", kind: "rest", exercises: [] },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W39 ─────────────────────────────────────────────────────
      {
        week: 39, note: "",
        days: [
          {
            theme: "腿", kind: "normal",
            exercises: [
              { name: "山羊挺身",   w: "自重",  r: "12", s: "2", feel: "",       done: false },
              { name: "山羊挺身",   w: "10kg",  r: "10", s: "2", feel: "腰酸",   done: false },
              { name: "坐式蹬腿",   w: "120kg", r: "12", s: "4", feel: "力竭",   done: false },
              { name: "大腿内收",   w: "30kg",  r: "12", s: "3", feel: "拉扯感", done: false },
              { name: "反向山羊挺身", w: "自重", r: "15", s: "4", feel: "",      done: false }
            ]
          },
          {
            theme: "拉", kind: "normal",
            exercises: [
              { name: "双臂下拉", w: "60kg",   r: "8",    s: "4", feel: "", done: false },
              { name: "高位下拉", w: "30kg",   r: "15",   s: "4", feel: "", done: false },
              { name: "肩推",     w: "20kg",   r: "8",    s: "4", feel: "", done: false },
              { name: "悬垂",     w: "自重",   r: "35秒+", s: "3", feel: "", done: false },
              { name: "臂屈伸",   w: "12.5kg", r: "15",   s: "2", feel: "", done: false }
            ]
          },
          {
            theme: "推", kind: "normal",
            exercises: [
              { name: "平板卧推",     w: "35kg", r: "12", s: "4", feel: "最后3个肌肉力竭，体力还有", done: true },
              { name: "上斜机械推胸", w: "25kg", r: "10", s: "4", feel: "还好，不是很累",            done: true },
              { name: "哑铃侧平举",   w: "4kg",  r: "12", s: "4", feel: "没有5kg，只有4/6",          done: true },
              { name: "绳索臂屈伸",   w: "15kg", r: "10", s: "4", feel: "肌肉力竭，下次15kg冲12次",  done: true },
              { name: "窄距俯卧撑",   w: "自重", r: "10", s: "3", feel: "肌肉体力都力竭",            done: true }
            ]
          },
          {
            theme: "腿/核心", kind: "normal",
            exercises: [
              { name: "大腿外展", w: "52.5kg", r: "15", s: "4", feel: "这是器材的最大重量；正好肌肉力竭；再进步一点可能这个器械就不适用了", done: true },
              { name: "大腿内收", w: "40kg",   r: "15", s: "4", feel: "第3组开始最后几个需要手部辅助", done: true },
              { name: "平板支撑", w: "—",      r: "75秒", s: "4", feel: "75秒*1 + 40秒*3", done: true },
              { name: "坐姿收腹", w: "42.5kg", r: "12", s: "3", feel: "", done: true },
              { name: "引体向上", w: "自重",   r: "1",   s: "3", feel: "验证背部；目前能做一个标准引体。双臂下拉可以拉动80kg（自重）1次，所以想要尝试", done: true }
            ]
          },
          {
            theme: "拉", kind: "normal",
            exercises: [
              { name: "坐姿划船",       w: "40kg", r: "10",    s: "4", feel: "顶峰停1-2秒",                                                            done: true },
              { name: "双臂下拉",       w: "65kg", r: "6",     s: "4", feel: "顶峰收缩停1-2秒",                                                        done: true },
              { name: "二头弯举（EZ杆）", w: "20kg", r: "10",  s: "4", feel: "张开角度控制在90-135度，后续维持20kg，尝试放下角度在135度到180度",       done: true },
              { name: "反向飞鸟",       w: "3kg",  r: "12",    s: "3", feel: "我的肩太弱，后续稳定在5kg争取做到12个*4；另加5kg×8×1组",               done: true },
              { name: "慢跑",           w: "—",    r: "30分钟", s: "1", feel: "cardio",                                                                done: true }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W40 ─────────────────────────────────────────────────────
      {
        week: 40, note: "10/01居家仅平板支撑; 10/02推拉核心; 10/04周日补强",
        days: [
          {
            theme: "腿", kind: "normal",
            exercises: [
              { name: "坐式蹬腿",   w: "130kg",  r: "10", s: "4", feel: "体力和肌肉都几乎极限",           done: true },
              { name: "大腿内收",   w: "42.5kg", r: "8",  s: "4", feel: "极限了，下次可以这个重量加次数",  done: true },
              { name: "坐姿腿伸展", w: "45kg",   r: "12", s: "4", feel: "重量适中，下次加2.5kg",          done: true },
              { name: "坐姿腿弯举", w: "50kg",   r: "12", s: "4", feel: "重量适中，下次加2.5kg",          done: true }
            ]
          },
          { theme: "聚餐休息", kind: "rest", exercises: [] },
          {
            theme: "拉", kind: "normal",
            note: "小肌肉提前做（平时没怎么练、放后面怕做不动）；一小时太短，四组做不完，部分动作只能三组。",
            exercises: [
              { name: "悬垂",        w: "自重", r: "45秒", s: "3", feel: "极限了",                done: true },
              { name: "锤式弯举",    w: "10kg", r: "8",    s: "4", feel: "小臂从来没练过，非常薄弱", done: true },
              { name: "哑铃耸肩",    w: "10kg", r: "15",   s: "4", feel: "",                     done: true },
              { name: "高位下拉",    w: "35kg", r: "10",   s: "4", feel: "下次试 40kg×8×4",       done: true },
              { name: "Y字哑铃上举", w: "3kg",  r: "15",   s: "3", feel: "",                     done: true },
              { name: "面拉",        w: "10kg", r: "10",   s: "3", feel: "",                     done: true },
              { name: "坐姿划船",    w: "40kg", r: "10",   s: "3", feel: "",                     done: true }
            ]
          },
          {
            theme: "居家 · 核心", kind: "normal",
            exercises: [
              { name: "平板支撑", w: "自重", r: "60秒", s: "4", feel: "", done: true }
            ]
          },
          {
            theme: "推 · 拉 · 核心", kind: "normal",
            exercises: [
              { name: "平板卧推",   w: "40kg", r: "8",   s: "4", feel: "", done: true },
              { name: "双臂下拉",   w: "65kg", r: "8",   s: "4", feel: "", done: true },
              { name: "面拉",       w: "20kg", r: "10",  s: "4", feel: "", done: true },
              { name: "侧平板支撑", w: "自重", r: "60秒", s: "2", feel: "", done: true }
            ]
          },
          {
            theme: "推（补）", kind: "normal",
            exercises: [
              { name: "哑铃侧平举",   w: "6kg",   r: "12",  s: "3", feel: "", done: false },
              { name: "平板卧推",     w: "40kg",  r: "8",   s: "4", feel: "首组尝试10~12次", done: false },
              { name: "上斜机械推胸", w: "25kg",  r: "10",  s: "3", feel: "", done: false },
              { name: "肩推",         w: "22.5kg", r: "8",  s: "3", feel: "", done: false },
              { name: "绳索臂屈伸",   w: "15kg",  r: "12",  s: "3", feel: "", done: false },
              { name: "哑铃仰卧上拉", w: "10kg",  r: "12",  s: "3", feel: "", done: false },
              { name: "俄式转体",     w: "自重",  r: "15",  s: "3", feel: "", done: false }
            ]
          },
          {
            theme: "周日补强", kind: "normal",
            exercises: [
              { name: "罗马尼亚硬拉", w: "40kg", r: "10",  s: "3", feel: "", done: false },
              { name: "站姿提踵",     w: "30kg", r: "15",  s: "3", feel: "", done: false },
              { name: "脚尖勾起练习", w: "自重", r: "20",  s: "3", feel: "", done: false },
              { name: "悬垂举腿",     w: "自重", r: "8",   s: "3", feel: "", done: false },
              { name: "绳索内旋",     w: "5kg",  r: "12",  s: "3", feel: "", done: false },
              { name: "反握弯举",     w: "10kg", r: "12",  s: "3", feel: "", done: false }
            ]
          }
        ]
      },
      // ── W41 ─────────────────────────────────────────────────────
      {
        week: 41, note: "腿拉混合（周二实练）· 锤式弯举已撤 · 周六补课腿/小腿 · 10/07推日实练已记录；上斜动作全撤（肩峰撞击），上胸改用低位绳索夹胸（肩痛停止）；下次卧推45kg×8×4；肩推≥25kg×8×3；侧平举改5kg×12×3（主动降重非退步）；W42外展57kg×8×4",
        days: [
          { theme: "周一未练", kind: "rest", exercises: [] },
          {
            theme: "腿 · 拉", kind: "normal",
            exercises: [
              { name: "悬垂举腿（曲腿）", w: "自重",   r: "8",  s: "5", feel: "", done: true },
              { name: "坐式蹬腿",         w: "120kg",  r: "8",  s: "4", feel: "腿部保持训练，加停顿和慢速，不继续冲重量", done: true },
              { name: "大腿外展",         w: "52.5kg", r: "10", s: "4", feel: "来了新机器，下周试试57kg×8×4", done: true },
              { name: "大腿内收",         w: "45kg",   r: "10", s: "4", feel: "新最大重量", done: true },
              { name: "双臂下拉",         w: "55kg",   r: "10", s: "4", feel: "引体向上最后很难拉，回到双臂下拉，减少重量，顶峰收缩拉到底", done: true },
              { name: "锤式弯举",         w: "10kg",   r: "8",  s: "2", feel: "主要练小臂，悬垂举腿、引体向上也能顺便练到小臂，后面不用安排", done: true }
            ]
          },
          {
            theme: "推", kind: "normal",
            note: "实际训练 2026-10-07；上斜因肩峰撞击感已撤，后续以低位绳索夹胸代替上胸训练（肩部不适立即停止）",
            exercises: [
              { name: "平板卧推",     w: "42.5kg", r: "9",  s: "4", feel: "下次卧推试试45kg×8×4", done: true },
              { name: "上斜机械推胸", w: "20kg",   r: "8",  s: "4", feel: "有点肩峰撞击的感觉，减少重量到20kg，后续不设置上斜卧推。胸没力了", done: true },
              { name: "肩推",         w: "25kg",   r: "8",  s: "3", feel: "", done: true },
              { name: "哑铃侧平举",   w: "5kg",    r: "10", s: "3", feel: "", done: true },
              { name: "悬垂举腿",     w: "自重",   r: "8",  s: "3", feel: "", done: true },
              { name: "俄式转体",     w: "自重",   r: "15", s: "3", feel: "", done: true }
            ]
          },
          {
            theme: "腿（维持）/ 肩背", kind: "normal",
            exercises: [
              { name: "反握弯举",     w: "10kg",   r: "12",  s: "3", feel: "", done: false },
              { name: "面拉",         w: "20kg",   r: "12",  s: "3", feel: "", done: false },
              { name: "绳索侧平举",   w: "5kg",    r: "15",  s: "3", feel: "", done: false },
              { name: "罗马尼亚硬拉", w: "50kg",   r: "10",  s: "3", feel: "", done: false },
              { name: "髋外展",       w: "52.5kg", r: "15",  s: "3", feel: "", done: false },
              { name: "侧平板支撑",   w: "自重",   r: "60秒", s: "2", feel: "", done: false },
              { name: "侧弯哑铃",     w: "8kg",    r: "12",  s: "3", feel: "", done: false },
              { name: "哑铃耸肩",     w: "10kg",   r: "15",  s: "3", feel: "", done: false },
              { name: "哑铃仰卧上拉", w: "10kg",   r: "12",  s: "3", feel: "上胸/胸小肌/前锯肌补充；覆盖W41遗漏肌群", done: false }
            ]
          },
          {
            theme: "肩臂", kind: "normal",
            exercises: [
              { name: "绳索内旋",       w: "5kg",  r: "12",  s: "3", feel: "", done: false },
              { name: "面拉",           w: "20kg", r: "12",  s: "3", feel: "", done: false },
              { name: "Y字哑铃上举",    w: "3kg",  r: "15",  s: "3", feel: "", done: false },
              { name: "双臂下拉",       w: "55kg", r: "10",  s: "4", feel: "有意降重，专注顶峰收缩拉到底（非退步调整）", done: false },
              { name: "二头弯举（EZ杆）", w: "20kg", r: "10", s: "3", feel: "维持20kg，专注全程活动度", done: false },
              { name: "过头臂屈伸",     w: "15kg", r: "10",  s: "3", feel: "", done: false },
              { name: "窄距俯卧撑",     w: "自重", r: "12",  s: "3", feel: "", done: false },
              { name: "反握弯举",       w: "10kg", r: "12",  s: "3", feel: "", done: false }
            ]
          },
          {
            theme: "补课（腿 · 小腿）", kind: "normal",
            note: "补W41周一缺课：腘绳肌、腓肠肌、比目鱼肌、胫骨前肌",
            exercises: [
              { name: "坐姿腿伸展",   w: "47.5kg", r: "12", s: "3", feel: "", done: false },
              { name: "坐姿腿弯举",   w: "52.5kg", r: "12", s: "3", feel: "", done: false },
              { name: "站姿提踵",     w: "45kg",   r: "12", s: "3", feel: "", done: false },
              { name: "脚尖勾起练习", w: "自重",   r: "20", s: "3", feel: "", done: false },
              { name: "悬垂",         w: "自重",   r: "50秒", s: "3", feel: "", done: false }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W42 ─────────────────────────────────────────────────────
      {
        week: 42,
        note: "",
        days: [
          {
            theme: "背",
            kind: "normal",
            exercises: [
              { name: "对握宽手下拉", w: "40kg", r: "12", s: "4", feel: "身体中立位", done: false },
              { name: "坐姿窄距下拉", w: "40kg", r: "12", s: "4", feel: "含胸位", done: false },
              { name: "高位下拉", w: "40kg", r: "12", s: "4", feel: "手肘向下回旋", done: false },
              { name: "固定器械划船", w: "40kg", r: "12", s: "4", feel: "全周伸；练完爬楼机20分钟；组间休50秒。", done: false }
            ]
          },
          {
            theme: "胸",
            kind: "normal",
            exercises: [
              { name: "史密斯推胸", w: "40kg", r: "12", s: "4", feel: "稳定肩胛，含杆重", done: false },
              { name: "固定坐姿推胸", w: "37.5kg", r: "12", s: "4", feel: "臂大肌贴紧靠背", done: false },
              { name: "哑铃上斜推胸", w: "单只12.5kg", r: "12", s: "4", feel: "臂大肌贴紧靠背，肩不适即停", done: false },
              { name: "站姿龙门架夹胸", w: "8kg", r: "12", s: "4", feel: "含胸位；练完爬楼机20分钟；组间休50秒。", done: false }
            ]
          },
          {
            theme: "肩",
            kind: "normal",
            exercises: [
              { name: "哑铃双臂上举", w: "10kg", r: "12", s: "4", feel: "", ss: 1, done: false },
              { name: "哑铃开合飞鸟", w: "10kg", r: "12", s: "4", feel: "稳定核心，小臂低于大臂", ss: 1, done: false },
              { name: "固定坐姿器械推肩", w: "20kg", r: "12", s: "4", feel: "肘内收", done: false },
              { name: "蝴蝶机反向飞鸟", w: "20kg", r: "12", s: "4", feel: "开肘", ss: 2, done: false },
              { name: "绳索面拉", w: "22.5kg", r: "12", s: "4", feel: "开肘；练完爬楼机20分钟；组间休50秒。", ss: 2, done: false }
            ]
          },
          {
            theme: "手臂",
            kind: "normal",
            exercises: [
              { name: "直杆绳索弯举", w: "15kg", r: "12", s: "4", feel: "夹肘", ss: 1, done: false },
              { name: "杠铃窄距弯举", w: "20kg", r: "12", s: "4", feel: "夹肘", ss: 1, done: false },
              { name: "哑铃坐姿臂屈伸", w: "单只10kg", r: "12", s: "4", feel: "核心稳定", ss: 2, done: false },
              { name: "俯身哑铃臂屈伸", w: "单只5kg", r: "12", s: "4", feel: "", ss: 2, done: false },
              { name: "杠铃宽距弯举", w: "17.5kg", r: "12", s: "4", feel: "肩后伸", ss: 3, done: false },
              { name: "哑铃坐姿弯举", w: "单只8kg", r: "12", s: "4", feel: "练完爬楼机20分钟；组间休50秒。", ss: 3, done: false }
            ]
          },
          {
            theme: "腿",
            kind: "normal",
            exercises: [
              { name: "倒蹬机", w: "120kg", r: "12", s: "4", feel: "腰背紧贴靠垫，停顿慢放，维持不加", done: false },
              { name: "史密斯深蹲", w: "40kg", r: "12", s: "4", feel: "躯干骨盆稳定，含杆重", done: false },
              { name: "坐姿腿弯举", w: "47.5kg", r: "12", s: "4", feel: "膝盖外旋", done: false },
              { name: "哑铃弓步走", w: "单只10kg", r: "14", s: "3", feel: "", ss: 1, done: false },
              { name: "哑铃深蹲", w: "单只10kg", r: "14", s: "3", feel: "练完爬楼机20分钟；组间休50秒。", ss: 1, done: false }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W43 ─────────────────────────────────────────────────────
      {
        week: 43,
        note: "10/23腿日：倒蹬120kg屈伸更大需扶膝；弓步走改单只10kg、72步（每边12步×3组）；腿弯举下次50kg",
        days: [
          {
            theme: "背",
            kind: "normal",
            exercises: [
              { name: "对握宽手下拉", w: "40kg", r: "12", s: "4", feel: "身体中立位", done: false },
              { name: "坐姿窄距下拉", w: "40kg", r: "12", s: "4", feel: "含胸位", done: false },
              { name: "高位下拉", w: "40kg", r: "12", s: "4", feel: "手肘向下回旋", done: false },
              { name: "固定器械划船", w: "40kg", r: "12", s: "4", feel: "全周伸；练完爬楼机20分钟；组间休50秒。", done: false }
            ]
          },
          {
            theme: "胸",
            kind: "normal",
            exercises: [
              { name: "史密斯推胸", w: "40kg", r: "12", s: "4", feel: "稳定肩胛，含杆重", done: false },
              { name: "固定坐姿推胸", w: "37.5kg", r: "12", s: "4", feel: "臂大肌贴紧靠背", done: false },
              { name: "哑铃上斜推胸", w: "单只12.5kg", r: "12", s: "4", feel: "臂大肌贴紧靠背，肩不适即停", done: false },
              { name: "站姿龙门架夹胸", w: "8kg", r: "12", s: "4", feel: "含胸位；练完爬楼机20分钟；组间休50秒。", done: false }
            ]
          },
          {
            theme: "肩",
            kind: "normal",
            exercises: [
              { name: "哑铃双臂上举", w: "10kg", r: "12", s: "4", feel: "", ss: 1, done: false },
              { name: "哑铃开合飞鸟", w: "10kg", r: "12", s: "4", feel: "稳定核心，小臂低于大臂", ss: 1, done: false },
              { name: "固定坐姿器械推肩", w: "20kg", r: "12", s: "4", feel: "肘内收", done: false },
              { name: "蝴蝶机反向飞鸟", w: "20kg", r: "12", s: "4", feel: "开肘", ss: 2, done: false },
              { name: "绳索面拉", w: "22.5kg", r: "12", s: "4", feel: "开肘；练完爬楼机20分钟；组间休50秒。", ss: 2, done: false }
            ]
          },
          {
            theme: "手臂",
            kind: "normal",
            exercises: [
              { name: "直杆绳索弯举", w: "15kg", r: "12", s: "4", feel: "夹肘", ss: 1, done: false },
              { name: "杠铃窄距弯举", w: "20kg", r: "12", s: "4", feel: "夹肘", ss: 1, done: false },
              { name: "哑铃坐姿臂屈伸", w: "单只10kg", r: "12", s: "4", feel: "核心稳定", ss: 2, done: false },
              { name: "俯身哑铃臂屈伸", w: "单只5kg", r: "12", s: "4", feel: "", ss: 2, done: false },
              { name: "杠铃宽距弯举", w: "17.5kg", r: "12", s: "4", feel: "肩后伸", ss: 3, done: false },
              { name: "哑铃坐姿弯举", w: "单只8kg", r: "12", s: "4", feel: "练完爬楼机20分钟；组间休50秒。", ss: 3, done: false }
            ]
          },
          {
            theme: "腿",
            kind: "normal",
            exercises: [
              { name: "倒蹬机", w: "120kg", r: "12", s: "4", feel: "机器自重53kg，合计约173kg；屈伸更大需扶膝，争取不用手扶", done: true },
              { name: "史密斯深蹲", w: "40kg", r: "12", s: "4", feel: "躯干骨盆稳定，含杆重", done: false },
              { name: "坐姿腿弯举", w: "47.5kg", r: "12", s: "4", feel: "下次试50kg", done: true },
              { name: "哑铃弓步走", w: "单只10kg", r: "每边12步", s: "3", feel: "共72步，每边12步", ss: 1, done: true },
              { name: "哑铃深蹲", w: "单只10kg", r: "14", s: "3", feel: "练完爬楼机20分钟；组间休50秒。", ss: 1, done: false }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W44 ─────────────────────────────────────────────────────
      {
        week: 44,
        note: "10/28肩日降重护肩已记。10/29手臂已记。10/30腿日：倒蹬120×12×4维持；史密斯+哑铃深蹲合并为哑铃深蹲单只20→35kg×12×4；腿弯举50×12×4；弓步走单只10kg×每边12步×4。周六：平板最长100秒，侧平板最长65秒；加练俯卧撑30个约40秒。Y字上举、仰卧上拉、脚尖勾起未做",
        days: [
          {
            theme: "背",
            kind: "normal",
            exercises: [
              { name: "对握宽手下拉", w: "50kg", r: "12", s: "4", feel: "末组最后1-2个接近力竭，动作略走形；下周维持50kg", done: true },
              { name: "坐姿窄距下拉", w: "50kg", r: "12", s: "4", feel: "同前，末组最后1-2个力竭；下周维持50kg", done: true },
              { name: "高位下拉", w: "50kg", r: "12", s: "4", feel: "前两组背已疲劳，明显没力；加长组间休息，末组只做10个", done: true },
              { name: "坐姿划船", w: "40/35/25/20kg", r: "12", s: "4", feel: "降重4组；沉肩、膝盖略高于坐台、身体不晃、坐直，想象双肘相碰", done: true }
            ]
          },
          {
            theme: "胸",
            kind: "normal",
            exercises: [
              { name: "杠铃卧推", w: "42/45/50kg", r: "12/12/9", s: "4", feel: "42kg×12余力多→45kg×12×2→50kg×9（留1-2个，怕力竭）", done: true },
              { name: "固定坐姿推胸", w: "50kg", r: "6/8", s: "4", feel: "排在卧推后；前2组6个、后2组8个", done: true },
              { name: "站姿龙门架夹胸", w: "10kg", r: "12", s: "4", feel: "下周保持", done: true },
              { name: "哑铃上斜推胸", w: "单只15kg", r: "8", s: "4", feel: "下周保持", done: true }
            ]
          },
          {
            theme: "肩",
            kind: "normal",
            exercises: [
              { name: "哑铃双臂上举", w: "7.5kg", r: "12", s: "4", feel: "降重护肩", ss: 1, done: true },
              { name: "哑铃开合飞鸟", w: "7.5kg", r: "12", s: "4", feel: "稳定核心，小臂低于大臂；下周保持降重护肩、动作做标准", ss: 1, done: true },
              { name: "固定坐姿器械推肩", w: "25kg", r: "12", s: "4", feel: "肘内收", ss: 2, done: true },
              { name: "蝴蝶机反向飞鸟", w: "20kg", r: "12", s: "4", feel: "开肘", ss: 2, done: true },
              { name: "绳索面拉", w: "15kg", r: "12", s: "4", feel: "小重量更有感觉", ss: 2, done: true }
            ]
          },
          {
            theme: "手臂",
            kind: "normal",
            exercises: [
              { name: "直杆绳索弯举", w: "20kg", r: "12", s: "4", feel: "这个强度合适", ss: 1, done: true },
              { name: "杠铃窄距弯举", w: "25kg", r: "12", s: "4", feel: "这个强度合适", ss: 1, done: true },
              { name: "哑铃坐姿弯举", w: "单只10kg", r: "12", s: "4", feel: "提升了重量，增加了组间休息", done: true },
              { name: "俯身哑铃臂屈伸", w: "单只7.5kg", r: "12", s: "4", feel: "", ss: 2, done: true },
              { name: "绳索臂屈伸", w: "15kg", r: "12", s: "4", feel: "替代哑铃坐姿臂屈伸", ss: 2, done: true }
            ]
          },
          {
            theme: "腿",
            kind: "normal",
            exercises: [
              { name: "倒蹬机", w: "120kg", r: "12", s: "4", feel: "维持120；自重53kg合计约173kg", done: true },
              { name: "哑铃深蹲", w: "单只20/35kg", r: "12", s: "4", feel: "史密斯+哑铃深蹲合并；20kg×12×2 → 35kg×12×2；下周挑战单只40kg×12×4", done: true },
              { name: "坐姿腿弯举", w: "50kg", r: "12", s: "4", feel: "完成50；下周试55kg", done: true },
              { name: "哑铃弓步走", w: "单只10kg", r: "每边12步", s: "4", feel: "维持10kg；4组", done: true }
            ]
          },
          {
            theme: "小肌群",
            kind: "normal",
            exercises: [
              { name: "平板支撑", w: "自重", r: "100秒", s: "3", feel: "最长100秒", done: true },
              { name: "侧平板支撑", w: "自重", r: "每边65秒", s: "2", feel: "最长65秒", done: true },
              { name: "Y字哑铃上举", w: "3kg", r: "12", s: "3", feel: "测试斜方下束；拇指朝上，肩不适即停", done: false },
              { name: "哑铃仰卧上拉", w: "8kg", r: "12", s: "3", feel: "测试前锯、胸小；肘微屈，肩不适即停", done: false },
              { name: "脚尖勾起练习", w: "自重", r: "20", s: "3", feel: "测试胫骨前肌；脚跟不离地", done: false },
              { name: "俯卧撑", w: "自重", r: "30", s: "1", feel: "约40秒；接近力竭但未到，自认做不到40个", done: true }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W45 ─────────────────────────────────────────────────────
      {
        week: 45,
        note: "腿日：倒蹬维持120；哑铃深蹲挑战单只40kg×12×4（史密斯已并入）；腿弯举试55；弓步走维持单只10kg×4组。背日坐姿窄距下拉改为40kg（换更窄的工具）。卧推改为50kg×6×4（矫正体态，减少卧推，增大后拉动作），坐姿推胸50kg冲12个；胸日加墙天使、俯卧Y字抬臂各12×4。肩日维持10/28重量×12×4；手臂维持10/29重量×12×4。11/07周六养伤未练（拇指）。对标人改为76kg/体脂14%",
        days: [
          {
            theme: "背",
            kind: "normal",
            exercises: [
              { name: "对握宽手下拉", w: "50kg", r: "12", s: "4", feel: "身体中立位", done: false },
              { name: "坐姿窄距下拉", w: "40kg", r: "12", s: "4", feel: "换更窄的工具", done: false },
              { name: "高位下拉", w: "40kg", r: "12", s: "4", feel: "手肘向下回旋", done: false },
              { name: "固定器械划船", w: "40kg", r: "12", s: "4", feel: "", done: false }
            ]
          },
          {
            theme: "胸",
            kind: "normal",
            exercises: [
              { name: "杠铃卧推", w: "50kg", r: "6", s: "4", feel: "矫正体态，减少卧推，增大后拉动作", done: false },
              { name: "固定坐姿推胸", w: "50kg", r: "12", s: "4", feel: "排在卧推后，争取12个×4；做不到就先稳8-10个", done: false },
              { name: "站姿龙门架夹胸", w: "10kg", r: "12", s: "4", feel: "保持", done: false },
              { name: "墙天使", w: "自重", r: "12", s: "4", feel: "矫正体态", done: false },
              { name: "俯卧Y字抬臂", w: "自重", r: "12", s: "4", feel: "矫正体态", done: false }
            ]
          },
          {
            theme: "有氧",
            kind: "normal",
            exercises: [
              { name: "跑步机", w: "—", r: "30分钟 / 坡度 9 / 速度 6", s: "1", feel: "全周伸；组间休50秒。", done: false }
            ]
          },
          {
            theme: "腿",
            kind: "normal",
            note: "右手拇指受伤，避免抓握，和周五手臂对调",
            exercises: [
              { name: "倒蹬机", w: "120kg", r: "12", s: "4", feel: "右手拇指受伤，避免抓握，和周五手臂对调。维持120；自重53kg合计约173kg", done: true },
              { name: "哑铃深蹲", w: "单只40kg", r: "12", s: "4", feel: "挑战；史密斯已并入哑铃深蹲", done: false },
              { name: "坐姿腿弯举", w: "52.5kg", r: "12", s: "4", feel: "比上次有提高，下周维持 52.5kg", done: true },
              { name: "哑铃弓步走", w: "单只10kg", r: "每边12步", s: "4", feel: "维持10kg；4组", done: false },
              { name: "臀外展", w: "57/64kg", r: "12", s: "3+1", feel: "比上次有提高，下周维持 64kg", done: true }
            ]
          },
          {
            theme: "手臂",
            kind: "normal",
            exercises: [
              { name: "直杆绳索弯举", w: "20kg", r: "12", s: "4", feel: "保持10/29重量，这个强度合适", ss: 1, done: false },
              { name: "杠铃窄距弯举", w: "25kg", r: "12", s: "4", feel: "保持10/29重量，这个强度合适", ss: 1, done: false },
              { name: "绳索臂屈伸", w: "20kg", r: "12", s: "4", feel: "替代哑铃坐姿臂屈伸", ss: 2, done: false },
              { name: "俯身哑铃臂屈伸", w: "单只10kg", r: "12", s: "4", feel: "保持10/29重量", ss: 2, done: false },
              { name: "杠铃宽距弯举", w: "17.5kg", r: "12", s: "4", feel: "肩后伸", ss: 3, done: false },
              { name: "哑铃坐姿弯举", w: "单只10kg", r: "12", s: "4", feel: "提升后保持；增加组间休息", ss: 3, done: false }
            ]
          },
          {
            theme: "养伤未练",
            kind: "rest",
            note: "在家休息，右手拇指养伤",
            exercises: []
          },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W46 ─────────────────────────────────────────────────────
      {
        week: 46,
        note: "右手拇指养伤，少抓握；周五改腹核心。11/10胸日实练后，下次胸日不低于：杠铃卧推 50kg×8×4（60kg×2已完成，可再测；不再按 50kg×6×4）；固定坐姿推胸 55kg×8×4；站姿龙门架夹胸仍 10kg×12×4（本次只记每边5kg，不把下次 10kg 改成每边或下调）；墙天使、俯卧Y字抬臂仍 12×4。不上斜，不加锤式弯举。",
        days: [
          {
            theme: "背",
            kind: "normal",
            note: "握力不适可用助力带",
            exercises: [
              { name: "双臂下拉", w: "65kg", r: "12", s: "4", feel: "相比第41周提升重量和次数，动作质量完全标准；换了计划之后提升很明显；充分休息。", done: true },
              { name: "窄距高位下拉", w: "45kg", r: "12", s: "4", feel: "提升了5kg（相对原计划/上周目标40kg）。", done: true },
              { name: "坐姿划船", w: "50kg", r: "12", s: "4", feel: "", done: true },
              { name: "跑步机", w: "—", r: "15分钟 / 坡度 9 / 速度 6", s: "1", feel: "", done: true }
            ]
          },
          {
            theme: "胸",
            kind: "normal",
            exercises: [
              { name: "杠铃卧推", w: "60/50kg", r: "2/8", s: "1+4", feel: "60kg×2（一组），然后 50kg×8×4。下次至少 50kg×8×4，不再按 50kg×6×4；60kg×2 已完成，可再测。矫正体态，不上斜。", done: true },
              { name: "固定坐姿推胸", w: "55kg", r: "8", s: "4", feel: "原计划 50kg×12×4。下次至少 55kg×8×4。", done: true },
              { name: "站姿龙门架夹胸", w: "每边5kg", r: "12", s: "4", feel: "本次每边5kg×12×4。下次目标仍 10kg×12×4，不因本次写法把 10kg 下调。", done: true },
              { name: "墙天使", w: "自重", r: "12", s: "2", feel: "体态；今天只做 12×2（计划 12×4）。下次仍 12×4。", done: true },
              { name: "俯卧Y字抬臂", w: "自重", r: "12", s: "2", feel: "体态；今天只做 12×2（计划 12×4）。下次仍 12×4。", done: true }
            ]
          },
          {
            theme: "肩",
            kind: "normal",
            exercises: [
              { name: "肩部训练", w: "—", r: "—", s: "—", feel: "原计划有氧，实际练了肩，未记录重量", done: true }
            ]
          },
          {
            theme: "腿",
            kind: "normal",
            note: "少抓握；倒蹬暂停+慢速维持",
            exercises: [
              { name: "倒蹬机", w: "120kg", r: "12", s: "4", feel: "维持120；自重53kg合计约173kg；暂停+慢速。按计划完成，未单独记录", done: true },
              { name: "史密斯深蹲", w: "40kg", r: "12", s: "4", feel: "替代未完成的哑铃深蹲；躯干骨盆稳定，含杆重。按计划完成，未单独记录", done: true },
              { name: "坐姿腿弯举", w: "52.5kg", r: "12", s: "4", feel: "维持W45。按计划完成，未单独记录", done: true },
              { name: "自重弓步走", w: "自重", r: "每边12步", s: "4", feel: "替代哑铃弓步走；少抓握。按计划完成，未单独记录", done: true },
              { name: "臀外展", w: "64kg", r: "12", s: "4", feel: "维持。按计划完成，未单独记录", done: true }
            ]
          },
          {
            theme: "腹肌/核心",
            kind: "normal",
            note: "替代手臂日；约1小时；少抓握，优先地面/器械",
            exercises: [
              { name: "平板支撑", w: "自重", r: "90秒", s: "4", feel: "按计划完成，未单独记录", done: true },
              { name: "侧平板支撑", w: "自重", r: "每边60秒", s: "3", feel: "按计划完成，未单独记录", done: true },
              { name: "卷腹", w: "自重", r: "15", s: "4", feel: "按计划完成，未单独记录", done: true },
              { name: "俄式转体", w: "自重", r: "20", s: "4", feel: "按计划完成，未单独记录", done: true },
              { name: "山羊挺身", w: "自重", r: "15", s: "4", feel: "腰背链；控制幅度。按计划完成，未单独记录", done: true },
              { name: "坐姿收腹", w: "—", r: "12", s: "4", feel: "器械可用则用；无则改仰卧举腿。按计划完成，未单独记录", done: true },
              { name: "仰卧举腿", w: "自重", r: "12", s: "3", feel: "替代悬垂举腿，少抓握。按计划完成，未单独记录", done: true }
            ]
          },
          { theme: "周六未练", kind: "rest", exercises: [] },
          {
            theme: "核心",
            kind: "normal",
            exercises: [
              { name: "平板支撑", w: "自重", r: "115秒", s: "1", feel: "最好成绩，超过之前最好 100 秒", done: true }
            ]
          }
        ]
      },
      // ── W47 ─────────────────────────────────────────────────────
      {
        week: 47,
        note: "",
        days: [
          {
            theme: "背",
            kind: "normal",
            note: "握力不适可用助力带",
            exercises: [
              { name: "高位下拉", w: "50kg", r: "12", s: "4", feel: "下周维持 50kg。", done: true },
              { name: "双臂下拉", w: "72.5/69/65kg", r: "17/8/8", s: "1+1+2", feel: "金字塔：72.5kg×17×1，69kg×8×1，65kg×8×2。高强度顶组 72.5kg×17，相对 W46 的 65kg×12×4 是新最好成绩。下周动作做标准，维持约 65–69kg。", done: true },
              { name: "坐姿划船", w: "50kg", r: "8", s: "4", feel: "做完前面高强度双臂下拉后有点没劲，次数从上周12降到8；下周保持50kg，争取回到12次。", done: true },
              { name: "窄距高位下拉", w: "48kg", r: "12", s: "4", feel: "相对 W46 的 45kg 增加了 3kg。下周维持 48kg。", done: true }
            ]
          },
          {
            theme: "肩",
            kind: "normal",
            note: "肩部和背部经过三个动作后力量明显下滑，尤其这几天提升重量后。",
            exercises: [
              { name: "吕小军飞鸟", w: "单手5kg", r: "8", s: "4", feel: "", done: true },
              { name: "实力推", w: "20kg", r: "10", s: "4", feel: "", done: true },
              { name: "哑铃开合飞鸟", w: "7.5kg", r: "12", s: "4", feel: "肩部和背部经过三个动作后力量明显下滑，尤其这几天提升重量后。", done: true }
            ]
          },
          {
            theme: "背",
            kind: "normal",
            note: "肩部和背部经过三个动作后力量明显下滑，尤其这几天提升重量后。",
            exercises: [
              { name: "宽握下拉", w: "57kg", r: "8", s: "4", feel: "", done: true },
              { name: "坐姿划船", w: "57kg", r: "8", s: "4", feel: "", done: true },
              { name: "引体向上", w: "减重/辅助21kg", r: "8", s: "2", feel: "辅助减重，不是加重。肩部和背部经过三个动作后力量明显下滑，尤其这几天提升重量后。", done: true }
            ]
          },
          {
            theme: "周四未练",
            kind: "rest",
            note: "太累，未练",
            exercises: []
          },
          {
            theme: "周五未练",
            kind: "rest",
            note: "周五没练",
            exercises: []
          },
          {
            theme: "腿 / 有氧",
            kind: "normal",
            note: "今天主要是提高体能以及大腿的后侧部分，让前后更加均衡",
            exercises: [
              { name: "硬拉", w: "20kg", r: "8", s: "4", feel: "膝盖微微内扣，不要让腰受力，直杆顺着胫骨上下；20kg拉完大腿后侧很舒服", done: true },
              { name: "臀外展", w: "65kg", r: "8", s: "4", feel: "用户记为大腿外展。", done: true },
              { name: "悬垂举腿", w: "自重", r: "10", s: "4", feel: "", done: true },
              { name: "跑步机", w: "—", r: "20分钟 / 坡度 0 / 速度 9", s: "1", feel: "今天主要是提高体能以及大腿的后侧部分，让前后更加均衡", done: true }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W48 ─────────────────────────────────────────────────────
      {
        week: 48,
        note: "",
        days: [
          {
            theme: "背",
            kind: "normal",
            exercises: [
              { name: "引体向上", w: "辅助/减重40kg", r: "6", s: "3", feel: "最宽握。辅助减重，不是加重。", done: true },
              { name: "引体向上", w: "辅助/减重20kg", r: "6", s: "3", feel: "中等握距。辅助减重，不是加重。", done: true },
              { name: "引体向上", w: "自重", r: "3", s: "3", feel: "正常握距。未报辅助，按自重记。", done: true }
            ]
          },
          {
            theme: "肩",
            kind: "normal",
            note: "用户感受：肩部的各个动作相比之前同动作都有所上升，虽然重量不大，但考虑到是肩部，算是正常的进步。此为个人感受；实力推本次 15kg×12×4，11/17 为 20kg×10×4，不表示各重量都加重。",
            exercises: [
              { name: "哑铃俯身开合", w: "10kg", r: "8", s: "4", feel: "", ss: 1, done: true },
              { name: "哑铃上举", w: "10kg", r: "8", s: "4", feel: "", ss: 1, done: true },
              { name: "实力推", w: "15kg", r: "12", s: "4", feel: "11/17 为 20kg×10×4，本次 15kg×12×4。用户感受有进步，这是个人感受，不是本次重量高于上次。", done: true },
              { name: "吕小军飞鸟", w: "单手5kg", r: "8", s: "4", feel: "", done: true },
              { name: "坐姿推肩", w: "22.5kg", r: "12", s: "4", feel: "用户感受：肩部的各个动作相比之前同动作都有所上升，虽然重量不大，但考虑到是肩部，算是正常的进步。此为个人感受，不是各重量都加重。", done: true }
            ]
          },
          {
            theme: "有氧",
            kind: "normal",
            exercises: [
              { name: "跑步机", w: "—", r: "20分钟 / 平均配速 6:22/公里", s: "1", feel: "今天是有氧。机器显示 228千卡、平均步速 06:22 分钟/公里。坡度未记录。由配速换算约 9.4km/h。", done: true }
            ]
          },
          {
            theme: "胸+肩B",
            kind: "normal",
            exercises: [
              { name: "低位绳索飞鸟", w: "每边5kg", r: "15", s: "4", feel: "", done: false },
              { name: "哑铃仰卧上拉", w: "10kg", r: "12", s: "4", feel: "", done: false },
              { name: "哑铃开合飞鸟", w: "7.5kg", r: "14", s: "4", feel: "", ss: 1, done: false },
              { name: "侧卧哑铃外旋", w: "单只2kg", r: "15", s: "4", feel: "", ss: 1, done: false },
              { name: "蝴蝶机反向飞鸟", w: "20kg", r: "15", s: "4", feel: "", ss: 2, done: false },
              { name: "绳索面拉", w: "15kg", r: "15", s: "4", feel: "", ss: 2, done: false },
              { name: "俯卧Y字抬臂", w: "自重", r: "12", s: "4", feel: "", done: false }
            ]
          },
          {
            theme: "练腿",
            kind: "normal",
            exercises: [
              { name: "硬拉", w: "50kg", r: "8", s: "2", feel: "", done: true },
              { name: "蹬腿", w: "120kg", r: "12", s: "2", feel: "", done: true },
              { name: "坐姿髋外展", w: "70kg", r: "12", s: "3", feel: "", done: true }
            ]
          },
          {
            theme: "核心",
            kind: "normal",
            exercises: [
              { name: "平板支撑", w: "自重", r: "120秒", s: "3", feel: "", done: false },
              { name: "侧平板支撑", w: "自重", r: "每边75秒", s: "2", feel: "", done: false },
              { name: "死虫", w: "自重", r: "每边10", s: "3", feel: "", done: false },
              { name: "山羊挺身", w: "自重", r: "15", s: "3", feel: "", done: false },
              { name: "脚尖勾起练习", w: "自重", r: "20", s: "3", feel: "", done: false }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W49 ─────────────────────────────────────────────────────
      {
        week: 49,
        note: "减脂至 2026-12-27：77kg / 体脂 12% / LBM 67.8kg / FFMI 19.6。重量维持，不按增肌加码。每次约 1 小时。不上斜。周三跑步机 25 分钟（坡度 9 / 速度 6）。周六练完可选轻松走 15–20 分钟，不是必做。",
        days: [
          {
            theme: "周一未练",
            kind: "rest",
            note: "因感冒休息一天",
            exercises: []
          },
          {
            theme: "周二未练",
            kind: "rest",
            note: "因感冒休息一天",
            exercises: []
          },
          {
            theme: "练胸",
            kind: "normal",
            exercises: [
              { name: "平板卧推", w: "60/55kg", r: "4/6", s: "1+2", feel: "60kg×4×1；55kg×6×2", done: true },
              { name: "坐姿推胸", w: "55kg", r: "7", s: "4", feel: "", done: true },
              { name: "龙门架夹胸", w: "单边7.5kg", r: "8", s: "4", feel: "", done: true }
            ]
          },
          {
            theme: "胸+肩B",
            kind: "normal",
            exercises: [
              { name: "低位绳索飞鸟", w: "每边下一档", r: "12", s: "4", feel: "相对每边 5kg 加一档", done: false },
              { name: "哑铃仰卧上拉", w: "12kg", r: "12", s: "4", feel: "", done: false },
              { name: "哑铃开合飞鸟", w: "7.5kg", r: "15", s: "4", feel: "", ss: 1, done: false },
              { name: "侧卧哑铃外旋", w: "单只3kg", r: "12", s: "4", feel: "", ss: 1, done: false },
              { name: "蝴蝶机反向飞鸟", w: "22.5kg", r: "12", s: "4", feel: "", ss: 2, done: false },
              { name: "绳索面拉", w: "17.5kg", r: "12", s: "4", feel: "", ss: 2, done: false },
              { name: "俯卧Y字抬臂", w: "自重", r: "12", s: "4", feel: "", done: false }
            ]
          },
          {
            theme: "周五测试日",
            kind: "normal",
            exercises: [
              { name: "大腿外展", w: "70/77/84/91kg", r: "12/12/8/4", s: "1+1+1+1", feel: "70kg×12；77kg×12；84kg×8；91kg×4", done: true },
              { name: "双臂下拉", w: "67.5/70/72.5/75kg", r: "12/12/10/6", s: "1+1+1+1", feel: "67.5kg×12；70kg×12；72.5kg×10；75kg×6", done: true },
              { name: "深蹲", w: "40kg", r: "8", s: "2", feel: "", done: true },
              { name: "硬拉", w: "30kg", r: "12", s: "1", feel: "时间不够回去上班", done: true }
            ]
          },
          {
            theme: "周六测试日",
            kind: "normal",
            exercises: [
              { name: "平板支撑", w: "自重", r: "2分钟", s: "1", feel: "", done: true },
              { name: "平板卧推", w: "55kg", r: "10/9/7", s: "3", feel: "55kg×10、9、7", done: true },
              { name: "龙门架夹胸", w: "单边10kg", r: "10", s: "4", feel: "", done: true }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W50 ─────────────────────────────────────────────────────
      {
        week: 50,
        note: "减脂至 2026-12-27：77kg / 体脂 12%。一周 胸肩/背/有氧/核心+手臂/腿/有氧，周日休息。周五后链腿（硬拉、坐姿腿弯举、大腿外展、倒蹬；不排深蹲）。重量取 12/4、12/5 测试。每次约 1 小时。不上斜。周三、周六跑步机都是 30 分钟（坡度 9 / 速度 6）。",
        days: [
          {
            theme: "胸肩",
            kind: "normal",
            exercises: [
              { name: "平板卧推", w: "55kg", r: "8-10", s: "3", feel: "按 12/5 测试 10/9/7，训练做到 8-10 即可，不冲 60kg", done: false },
              { name: "坐姿推胸", w: "55kg", r: "8", s: "4", feel: "12/2 是 55kg×7×4，先站稳 8 个", done: false },
              { name: "实力推", w: "20kg", r: "10", s: "4", feel: "用户改回 20kg；按 11/17 做过的 20kg×10×4。不再按 15kg 降重保持。", done: false },
              { name: "哑铃开合飞鸟", w: "10kg", r: "10-12", s: "4", feel: "用户提到 10kg；上次实练是 11/17 的 7.5kg×12×4，次数略留余地。", done: false }
            ]
          },
          {
            theme: "背",
            kind: "normal",
            exercises: [
              { name: "双臂下拉", w: "72.5kg", r: "8-10", s: "4", feel: "用户改用 72.5kg；测试日 72.5kg×10，训练 8-10 次，组组留 1-2 个。", done: false },
              { name: "坐姿划船", w: "50kg", r: "8-10", s: "4", feel: "11/16 这重量做过 8 个", done: false },
              { name: "高位下拉", w: "50kg", r: "12", s: "4", feel: "按 11/16", done: false },
              { name: "引体向上", w: "自重", r: "3-6", s: "3", feel: "11/23 自重做过 3次×3，辅助减重 20kg 做过 6次×3；做不满就用辅助", done: false }
            ]
          },
          {
            theme: "有氧",
            kind: "normal",
            exercises: [
              { name: "跑步机", w: "—", r: "30分钟 / 坡度 9 / 速度 6", s: "1", feel: "减脂期 W50，坡度 9 / 速度 6。", done: false },
              { name: "绳索面拉", w: "15kg", r: "12", s: "3", feel: "实练过 15kg×12×4，小重量更有感觉；有氧日先 3 组", done: false },
              { name: "哑铃侧平举", w: "5kg", r: "10", s: "3", feel: "上次实练是 2026-10-07 的 5kg×10×3，隔了较久，先从这里接", done: false },
              { name: "侧卧哑铃外旋", w: "单只2kg", r: "12", s: "3", feel: "没有实练记录，起步重量", done: false }
            ]
          },
          {
            theme: "核心+手臂",
            kind: "normal",
            exercises: [
              { name: "悬垂举腿", w: "自重", r: "10", s: "4", feel: "11/21 做过", done: false },
              { name: "平板支撑", w: "自重", r: "100-120秒", s: "3", feel: "12/5 测过 2分钟×1，训练不必连两组都做成力竭", done: false },
              { name: "绳索弯举", w: "20kg", r: "12", s: "4", feel: "按直杆绳索弯举实练 20kg×12×4，当时觉得强度合适", done: false },
              { name: "绳索臂屈伸", w: "15kg", r: "12", s: "4", feel: "按实练 15kg×12×4；20kg 只出现在计划里还没练过，不跳", done: false }
            ]
          },
          {
            theme: "练腿",
            kind: "normal",
            exercises: [
              { name: "硬拉", w: "50kg", r: "8", s: "3", feel: "按 11/27；12/4 的 30kg×12 是时间不够，不按那个定", done: false },
              { name: "坐姿腿弯举", w: "52.5kg", r: "12", s: "4", feel: "", done: false },
              { name: "大腿外展", w: "84kg", r: "8", s: "3", feel: "用户改用 84kg；测试日 84kg×8，训练按 8 次，不冲 91kg。", done: false },
              { name: "倒蹬机", w: "120kg", r: "12", s: "3", feel: "不排深蹬", done: false }
            ]
          },
          {
            theme: "有氧",
            kind: "normal",
            exercises: [
              { name: "跑步机", w: "—", r: "30分钟 / 坡度 9 / 速度 6", s: "1", feel: "周六固定 30 分钟", done: false },
              { name: "墙天使", w: "自重", r: "12", s: "3", feel: "11/10 做了 12×2，计划是 12×4，有氧日先 3 组", done: false },
              { name: "俯卧Y字抬臂", w: "自重", r: "12", s: "3", feel: "同样按 11/10", done: false },
              { name: "死虫", w: "自重", r: "每边10-12", s: "3", feel: "没有实练记录，建议起步", done: false }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W51 ─────────────────────────────────────────────────────
      {
        week: 51,
        note: "减脂至 2026-12-27：77kg / 体脂 12%。一周同 W50：胸肩/背/有氧/核心+手臂/腿/有氧，周日休息。周五后链腿，不排深蹲。重量同 W50。每次约 1 小时。不上斜。周三跑步机 35 分钟，周六仍 30 分钟（坡度 9 / 速度 6）。",
        days: [
          {
            theme: "胸肩",
            kind: "normal",
            exercises: [
              { name: "平板卧推", w: "55kg", r: "8", s: "3", feel: "今天做到 8 个；重量未改，仍 55kg。", done: true },
              { name: "坐姿推胸", w: "57.5kg", r: "8", s: "4", feel: "今天重量提到 57.5kg；次数组数未改，仍 8×4。", done: true },
              { name: "实力推", w: "30kg", r: "12", s: "4", feel: "今天实力推改为 30kg×12×4。", done: true },
              { name: "哑铃开合飞鸟", w: "10kg", r: "12/12/10/10", s: "4", feel: "今天的开合飞鸟做了两组十二个两组十个；重量未改，仍 10kg。", done: true }
            ]
          },
          {
            theme: "背",
            kind: "normal",
            exercises: [
              { name: "双臂下拉", w: "72.5kg", r: "10", s: "4", feel: "下周每组保10冲12", done: true },
              { name: "坐姿划船", w: "55kg", r: "8", s: "4", feel: "用户记为划船。组数写错，更正为 4 组。下周维持55kg，保8冲12个每组。", done: true },
              { name: "高位下拉", w: "55kg", r: "12", s: "4", feel: "下周维持55kg，保持12个每组", done: true },
              { name: "引体向上", w: "减重40kg", r: "8", s: "2", feel: "引体向上_最宽距。辅助减重，不是加重。", done: true }
            ]
          },
          {
            theme: "有氧",
            kind: "normal",
            exercises: [
              { name: "跑步机", w: "—", r: "35分钟 / 坡度 9 / 速度 6", s: "1", feel: "减脂期 W51，坡度 9 / 速度 6。", done: false },
              { name: "绳索面拉", w: "15kg", r: "12", s: "3", feel: "实练过 15kg×12×4，小重量更有感觉；有氧日先 3 组", done: false },
              { name: "哑铃侧平举", w: "5kg", r: "10", s: "3", feel: "上次实练是 2026-10-07 的 5kg×10×3，隔了较久，先从这里接", done: false },
              { name: "侧卧哑铃外旋", w: "单只2kg", r: "12", s: "3", feel: "没有实练记录，起步重量", done: false }
            ]
          },
          {
            theme: "核心+手臂",
            kind: "normal",
            exercises: [
              { name: "悬垂举腿", w: "自重", r: "10", s: "4", feel: "按计划完成。11/21 做过", done: true },
              { name: "平板支撑", w: "自重", r: "120秒", s: "3", feel: "今天 120 秒；组数未说，仍按计划 3 组。", done: true },
              { name: "绳索弯举", w: "20kg", r: "12", s: "4", feel: "按计划完成。按直杆绳索弯举实练 20kg×12×4，当时觉得强度合适", done: true },
              { name: "绳索臂屈伸", w: "15kg", r: "12", s: "4", feel: "按计划完成。按实练 15kg×12×4；20kg 只出现在计划里还没练过，不跳", done: true }
            ]
          },
          {
            theme: "练腿",
            kind: "normal",
            exercises: [
              { name: "硬拉", w: "50kg", r: "8", s: "3", feel: "按 11/27；12/4 的 30kg×12 是时间不够，不按那个定", done: false },
              { name: "坐姿腿弯举", w: "52.5kg", r: "12", s: "4", feel: "", done: false },
              { name: "大腿外展", w: "84kg", r: "8", s: "3", feel: "用户改用 84kg；测试日 84kg×8，训练按 8 次，不冲 91kg。", done: false },
              { name: "倒蹬机", w: "120kg", r: "12", s: "3", feel: "不排深蹬", done: false }
            ]
          },
          {
            theme: "有氧",
            kind: "normal",
            exercises: [
              { name: "跑步机", w: "—", r: "30分钟 / 坡度 9 / 速度 6", s: "1", feel: "周六固定 30 分钟", done: false },
              { name: "墙天使", w: "自重", r: "12", s: "3", feel: "11/10 做了 12×2，计划是 12×4，有氧日先 3 组", done: false },
              { name: "俯卧Y字抬臂", w: "自重", r: "12", s: "3", feel: "同样按 11/10", done: false },
              { name: "死虫", w: "自重", r: "每边10-12", s: "3", feel: "没有实练记录，建议起步", done: false }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      },
      // ── W52 ─────────────────────────────────────────────────────
      {
        week: 52,
        note: "减脂维持至 2026-12-27：77kg / 体脂 12%。一周同 W50：胸肩/背/有氧/核心+手臂/腿/有氧，周日休息。周五后链腿，不排深蹲。周一胸肩按 12/14 实练，周二背按 12/15，其余重量同 W50。每次约 1 小时。不上斜。周三跑步机 40 分钟，周六仍 30 分钟（坡度 9 / 速度 6）。",
        days: [
          {
            theme: "胸肩",
            kind: "normal",
            exercises: [
              { name: "平板卧推", w: "55kg", r: "8", s: "3", feel: "按 12/14 实练 55kg×8×3", done: false },
              { name: "坐姿推胸", w: "57.5kg", r: "8", s: "4", feel: "按 12/14 提到的 57.5kg×8×4", done: false },
              { name: "实力推", w: "30kg", r: "12", s: "4", feel: "按 12/14 改为 30kg×12×4", done: false },
              { name: "哑铃开合飞鸟", w: "10kg", r: "12/12/10/10", s: "4", feel: "按 12/14 实练 10kg，两组 12 个、两组 10 个", done: false }
            ]
          },
          {
            theme: "背",
            kind: "normal",
            exercises: [
              { name: "双臂下拉", w: "72.5kg", r: "10-12", s: "4", feel: "按 12/15，每组保10冲12", done: false },
              { name: "坐姿划船", w: "55kg", r: "8-12", s: "4", feel: "按 12/15，维持55kg，保8冲12个每组。", done: false },
              { name: "高位下拉", w: "55kg", r: "12", s: "4", feel: "按 12/15，维持55kg，保持12个每组", done: false },
              { name: "引体向上", w: "自重", r: "3-6", s: "3", feel: "11/23 自重做过 3次×3，辅助减重 20kg 做过 6次×3；做不满就用辅助", done: false }
            ]
          },
          {
            theme: "有氧",
            kind: "normal",
            exercises: [
              { name: "跑步机", w: "—", r: "40分钟 / 坡度 9 / 速度 6", s: "1", feel: "减脂期 W52，坡度 9 / 速度 6。", done: false },
              { name: "绳索面拉", w: "15kg", r: "12", s: "3", feel: "实练过 15kg×12×4，小重量更有感觉；有氧日先 3 组", done: false },
              { name: "哑铃侧平举", w: "5kg", r: "10", s: "3", feel: "上次实练是 2026-10-07 的 5kg×10×3，隔了较久，先从这里接", done: false },
              { name: "侧卧哑铃外旋", w: "单只2kg", r: "12", s: "3", feel: "没有实练记录，起步重量", done: false }
            ]
          },
          {
            theme: "核心+手臂",
            kind: "normal",
            exercises: [
              { name: "悬垂举腿", w: "自重", r: "10", s: "4", feel: "11/21 做过", done: false },
              { name: "平板支撑", w: "自重", r: "100-120秒", s: "3", feel: "12/5 测过 2分钟×1，训练不必连两组都做成力竭", done: false },
              { name: "绳索弯举", w: "20kg", r: "12", s: "4", feel: "按直杆绳索弯举实练 20kg×12×4，当时觉得强度合适", done: false },
              { name: "绳索臂屈伸", w: "15kg", r: "12", s: "4", feel: "按实练 15kg×12×4；20kg 只出现在计划里还没练过，不跳", done: false }
            ]
          },
          {
            theme: "练腿",
            kind: "normal",
            exercises: [
              { name: "硬拉", w: "50kg", r: "8", s: "3", feel: "按 11/27；12/4 的 30kg×12 是时间不够，不按那个定", done: false },
              { name: "坐姿腿弯举", w: "52.5kg", r: "12", s: "4", feel: "", done: false },
              { name: "大腿外展", w: "84kg", r: "8", s: "3", feel: "用户改用 84kg；测试日 84kg×8，训练按 8 次，不冲 91kg。", done: false },
              { name: "倒蹬机", w: "120kg", r: "12", s: "3", feel: "不排深蹬", done: false }
            ]
          },
          {
            theme: "有氧",
            kind: "normal",
            exercises: [
              { name: "跑步机", w: "—", r: "30分钟 / 坡度 9 / 速度 6", s: "1", feel: "周六固定 30 分钟", done: false },
              { name: "墙天使", w: "自重", r: "12", s: "3", feel: "11/10 做了 12×2，计划是 12×4，有氧日先 3 组", done: false },
              { name: "俯卧Y字抬臂", w: "自重", r: "12", s: "3", feel: "同样按 11/10", done: false },
              { name: "死虫", w: "自重", r: "每边10-12", s: "3", feel: "没有实练记录，建议起步", done: false }
            ]
          },
          { theme: "—", kind: "rest", exercises: [] }
        ]
      }
    ]
  }
};
