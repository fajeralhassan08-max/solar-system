// مشروع «مدينة الأشكال» بصيغة MyWebAR — نفس بنية مشروع الصحراء (أرضية + جدران + مجسمات متحركة + روابط)
// base = رابط التطبيق (للأزرار)، assets = مكان ملفات الصور والمجسمات
export function buildSpace(base, assets) {
  const now = '2026-12-17T14:00:00.000000Z';
  const PI = Math.PI;
  let id = -630000000, bid = 3760000;
  const obj = (list, ver, caption, vars, { p = [0, 0, 0], r = [0, PI, 0], s = 1, sxyz, anim = false, link } = {}) => {
    const oid = (id -= 100);
    const beh = [];
    if (anim) beh.push({ list: 7, vars: { Index: '0', Loop: '1', Stop_animation_on_last_frame: '1', Delay: '0' } });
    if (link) beh.push({ list: 1, vars: { url: link, target: '_blank' } });
    const [sx, sy, sz] = sxyz || [s, s, s];
    return {
      id: oid, object_list_id: list, caption_tooltip: caption,
      transform_pos_x: +p[0].toFixed(3), transform_pos_y: +p[1].toFixed(3), transform_pos_z: +p[2].toFixed(3),
      transform_rot_x: +r[0].toFixed(3), transform_rot_y: +r[1].toFixed(3), transform_rot_z: +r[2].toFixed(3), transform_rot_w: 0,
      transform_scale: 1, scene_template_transform: '', vars, created_at: now, updated_at: now,
      transform_scale_x: sx, transform_scale_y: sy, transform_scale_z: sz, visible: true, object_list_version_id: ver,
      behaviours: beh.map((b) => ({ id: bid++, behaviour_list_id: b.list, page_object_id: oid, source_page_object_id: oid, vars: b.vars, created_at: now, updated_at: now }))
    };
  };
  const img = (file, o) => obj(1, 521, file, { url: assets + file, Alpha_Transparency: '1' }, o);
  const glb = (file, o) => obj(2, 524, file, { url: assets + file }, { anim: true, ...o });
  // نماذج من مكتبة MyWebAR نفسها (نفس روابط مشروع الصحراء)
  const lib = (name, url, o) => obj(2, 524, name, { url }, { anim: true, ...o });
  const LIB = {
    bird: 'https://user.cdn.mywebar.com/examples2022/Models/Animals&Pets/Bird_yellow.glb?hash=85898dc9138726210edcb87f6c0d887b&_=1794154758876',
    cloud: 'https://user.cdn.mywebar.com/examples2022/Models/Plants&Nature/Cloud.glb?hash=e53712a72d3d97c45e839fa7ca2d0185&_=1794154758879',
    bush: 'https://user.cdn.mywebar.com/examples2022/Models/Plants&Nature/Bush_little.glb?hash=9e4d15cd4925632bc7a62c800dbea642&_=1794154758879',
    dino: 'https://user.cdn.mywebar.com/examples2022/Models/Animals&Pets/Kids/Dino_kids_Triceratops.glb?hash=5c0f50bcab0fa6fb8793b0fa2f84c82c&_=1794154758877'
  };
  const light = (list, ver, p) => obj(list, ver, 'Color 0xffffff, Intensity 1', { Color: '0xffffff', Intensity: '1' }, { p, r: [0, 0, 0] });
  const QZ = base + 'space_quiz.html';
  const objects = [
    light(8, 529, [3, 3, 0]),
    light(12, 533, [0, 0, 0]),
    // ===== قاعة المعرض الفضائية =====
    img('space_floor.jpg', { p: [0, 0.02, -1.85], r: [-PI / 2, 0, 0], s: 7.65 }),
    img('space_back.jpg', { p: [0, 1.9, 0.3], s: 7.6 }),
    img('space_side.jpg', { p: [3.8, 1.9, -1.85], r: [0, -PI / 2, 0], s: 7.6 }),
    img('space_side.jpg', { p: [-3.8, 1.9, -1.85], r: [0, PI / 2, 0], s: 7.6 }),
    img('space_title.png', { p: [0, 3.35, 0.1], s: 2.6 }),
    // ===== الشمس ثم الكواكب بترتيب بعدها =====
    glb('space_sun.glb', { p: [-2.85, 1.55, -1.3], s: 1.55 }),
    glb('space_stand.glb', { p: [-1.45, 0, -2.0] }),
    glb('space_stand.glb', { p: [0.2, 0, -2.0] }),
    glb('space_stand.glb', { p: [2.3, 0, -2.0] }),
    glb('space_mercury.glb', { p: [-1.45, 1.22, -2.0], s: 1.2 }),
    glb('space_earth.glb', { p: [0.2, 1.25, -2.0], s: 1.2 }),
    glb('space_neptune.glb', { p: [2.3, 1.28, -2.0], s: 1.2 }),
    img('space_info_mercury.png', { p: [-1.45, 0.42, -2.75], s: 0.8 }),
    img('space_info_earth.png', { p: [0.2, 0.42, -2.75], s: 0.8 }),
    img('space_info_neptune.png', { p: [2.3, 0.42, -2.75], s: 0.8 }),
    // ===== الفكرة الرئيسية =====
    img('space_rule.png', { p: [0, 2.42, -1.6], s: 2.45 }),
    // ===== مجسّم المدارات المتحرك =====
    glb('space_orrery.glb', { p: [0, 0, -4.0], s: 0.95 }),
    img('space_note.png', { p: [-1.45, 0.4, -4.95], r: [0, PI - 0.3, 0], s: 0.72 }),
    // ===== رواد الفضاء والصاروخ =====
    glb('space_astronaut.glb', { p: [-2.4, 0, -3.7], r: [0, PI - 0.45, 0], s: 1.1, link: QZ }),
    img('space_bubble.png', { p: [-2.3, 1.85, -3.8], r: [0, PI - 0.45, 0], s: 1.3 }),
    glb('space_floater.glb', { p: [3.05, 2.55, -1.1], r: [0, PI + 0.6, 0], s: 0.9 }),
    glb('space_rocket.glb', { p: [3.05, 0, -3.3], s: 1.15 }),
    img('space_btn_quiz.png', { p: [2.35, 0.5, -4.65], r: [0, PI + 0.4, 0], s: 0.7, link: QZ })
  ];
  return { objects, isMywebarProject: true };
}
