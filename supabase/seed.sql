-- Seed 資料：五術道典與 MVP 內容

insert into scriptures (id, name_zh, name_en, description, color, display_order) values
  ('shan',  '山', 'Shan',  '煉氣築基・丹道', '#52796f', 1),
  ('yi',    '醫', 'Yi',    '靈醫之術・百草經', '#6b998c', 2),
  ('ming',  '命', 'Ming',  '觀命之術・定數閣', '#c9a961', 3),
  ('xiang', '相', 'Xiang', '慧眼觀相・明鑑堂', '#6b4e8e', 4),
  ('bu',    '卜', 'Bu',    '卜筮之道・問天閣', '#c73e3a', 5)
on conflict (id) do nothing;

insert into sects (id, scripture_id, name_zh, description, difficulty, display_order, is_premium) values
  ('yijing',    'bu',    '易經入門', '六十四卦的根基',  3, 1, false),
  ('liuyao',    'bu',    '六爻',     '爻變與世應基礎',  4, 2, true),
  ('meihua',    'bu',    '梅花易數', '以象取數之法',    4, 3, true),
  ('bazi',      'ming',  '八字入門', '天干地支、五行生剋', 3, 1, false),
  ('ziwei',     'ming',  '紫微斗數', '十四主星、命宮排法',   4, 2, true),
  ('mianxiang', 'xiang', '面相入門', '三停五嶽與十二宮位', 3, 1, false),
  ('shouxiang', 'xiang', '手相入門', '掌丘與主線',         3, 2, true)
on conflict (id) do nothing;

-- 第一篇章範例
insert into chapters (sect_id, title, description, display_order, is_premium)
select 'yijing', '第一篇・太極兩儀', '認識陰陽的基本符號與意義', 1, false
where not exists (select 1 from chapters where sect_id='yijing' and display_order=1);

insert into chapters (sect_id, title, description, display_order, is_premium)
select 'yijing', '第二篇・先天八卦', '乾兌離震巽坎艮坤，八卦的名、象、性', 2, false
where not exists (select 1 from chapters where sect_id='yijing' and display_order=2);
