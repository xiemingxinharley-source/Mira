export const meals = [
  ['Salmon & Quinoa Bowl|三文鱼藜麦碗|三文魚藜麥碗', 78, 'Lunch', 'salmon', 'Salmon, quinoa, avocado, mixed greens|三文鱼、藜麦、牛油果、杂菜|三文魚、藜麥、牛油果、雜菜', 'Fish|鱼类|魚類', 31, 460, 0],
  ['Steamed Chicken & Brown Rice|蒸鸡糙米饭|蒸雞糙米飯', 68, 'Lunch', 'chicken', 'Chicken, brown rice, broccoli, carrot|鸡肉、糙米、西兰花、胡萝卜|雞肉、糙米、西蘭花、紅蘿蔔', 'Soy|大豆|大豆', 40, 425, 2],
  ['Blueberry Yogurt|蓝莓酸奶|藍莓乳酪', 36, 'Snacks', 'yogurt', 'Plain yogurt, blueberries, oats|原味酸奶、蓝莓、燕麦|原味乳酪、藍莓、燕麥', 'Milk, oats|乳制品、燕麦|乳製品、燕麥', 20, 210, 1],
  ['Tofu & Vegetable Rice Bowl|豆腐蔬菜饭|豆腐蔬菜飯', 62, 'Dinner', 'tofu', 'Tofu, brown rice, cabbage, mushrooms|豆腐、糙米、卷心菜、香菇|豆腐、糙米、椰菜、冬菇', 'Soy|大豆|大豆', 43, 390, 2],
  ['Avocado & Egg Salad|牛油果鸡蛋沙拉|牛油果雞蛋沙律', 55, 'Breakfast', 'egg', 'Avocado, egg, lettuce, tomato|牛油果、鸡蛋、生菜、番茄|牛油果、雞蛋、生菜、番茄', 'Egg|鸡蛋|雞蛋', 16, 325, 3],
  ['Mushroom & Chicken Bowl|香菇鸡肉碗|冬菇雞肉碗', 72, 'Dinner', 'mushroom', 'Chicken, mushrooms, brown rice, greens|鸡肉、香菇、糙米、青菜|雞肉、冬菇、糙米、青菜', 'Soy|大豆|大豆', 37, 430, 2],
  ['Grilled Fish & Greens|烤鱼与青菜|烤魚與青菜', 82, 'Dinner', 'fish', 'Fish, green beans, brown rice|鱼肉、四季豆、糙米|魚肉、四季豆、糙米', 'Fish|鱼类|魚類', 29, 420, 0],
  ['Mixed Grain Chicken Salad|杂粮鸡肉沙拉|雜糧雞肉沙律', 69, 'Lunch', 'salad', 'Chicken, barley, quinoa, rocket|鸡肉、大麦、藜麦、芝麻菜|雞肉、大麥、藜麥、芝麻菜', 'Barley|大麦|大麥', 34, 405, 0],
  ['Apple Cinnamon Oats|苹果肉桂燕麦|蘋果肉桂燕麥', 42, 'Breakfast', 'oats', 'Apple, cinnamon, oats, milk|苹果、肉桂、燕麦、牛奶|蘋果、肉桂、燕麥、牛奶', 'Milk, oats|乳制品、燕麦|乳製品、燕麥', 35, 280, 1],
  ['Edamame & Sesame|芝麻毛豆|芝麻毛豆', 29, 'Snacks', 'edamame', 'Edamame, sesame, sea salt|毛豆、芝麻、海盐|毛豆、芝麻、海鹽', 'Soy, sesame|大豆、芝麻|大豆、芝麻', 13, 150, 2],
  ['Egg & Mushroom Toast|鸡蛋香菇吐司|雞蛋冬菇多士', 48, 'Breakfast', 'toast', 'Egg, mushrooms, wholegrain bread|鸡蛋、香菇、全麦面包|雞蛋、冬菇、全麥麵包', 'Egg, wheat|鸡蛋、小麦|雞蛋、小麥', 26, 310, 3],
  ['Pear & Walnut Cup|梨与核桃杯|梨與合桃杯', 34, 'Snacks', 'pear', 'Pear, walnuts, plain yogurt|梨、核桃、原味酸奶|梨、合桃、原味乳酪', 'Tree nuts, milk|坚果、乳制品|堅果、乳製品', 22, 190, 1],
]
export const moods = ['Happy|开心|開心','Calm|平静|平靜','Tired|疲倦|疲倦','Anxious|焦虑|焦慮','Sad|难过|難過']
export const mealTypes = {All:'All|全部|全部',Breakfast:'Breakfast|早餐|早餐',Lunch:'Lunch|午餐|午餐',Dinner:'Dinner|晚餐|晚餐',Snacks:'Snacks|小食|小食'}
export const orderStages = ['Confirmed|已确认|已確認','Preparing|准备中|準備中','On the way|配送中|配送中','Delivered|已送达|已送達']
export const reminders = ['Meal reminder|用餐提醒|用餐提醒','Mood check-in|心情签到|心情簽到','Patch replacement|贴片更换|貼片更換','Appointment reminder|预约提醒|預約提醒','Health record reminder|健康记录提醒|健康記錄提醒']
export const foodCards = ['Avocado|牛油果|牛油果','Blueberry|蓝莓|藍莓','Carrot|胡萝卜|紅蘿蔔','Egg|鸡蛋|雞蛋']
export const scenarios = {
  normal: ['In range|平稳|平穩', 5.4, 'check', 'normal'],
  high: ['High|偏高|偏高', 8.4, 'arrow-up', 'high'],
  low: ['Low|偏低|偏低', 3.3, 'arrow-down', 'low'],
  meal: ['After meal|餐后|餐後', 6.8, 'utensils', 'normal'],
}
export const day = (date = Date.now()) => new Date(date + 28800000).toISOString().slice(0, 10)
export function initialState() {
  const now = Date.now()
  const current = new Date(day(now) + 'T09:42:00+08:00').getTime()
  const latest = Math.min(now, current)
  return {
    lang: 'en', name: 'Irene Lau', age:35, occupation:'Chinese Teacher', week:26,
    onboarded: false, dueDate:day(now+14*7*86400000), active: true, patch: 'MIRA-026', activated: now - 4 * 3600000,
    patchEvents: [{type:'Activated|已激活|已啟用', time:now - 4 * 3600000, patch:'MIRA-026'}],
    records: [
      ...[22,18,14,9,6,4,2,1].map((days,i)=>({value:[4.8,5.6,5.1,5.8,5.3,6,5.6,5.2][i],time:latest-days*86400000,scenario:'normal',context:'before'})),
      ...[4.8,5.25,5.12,5.7,5.6,5.95,5.48,5.4].map((value,index,array) => ({value, time:latest - (array.length-1-index)*2700000, scenario:'normal', context:index===4?'after':'before'})),
    ],
    notifications: [], cart: {}, favorites: [], orders: [], logs: [], done: {}, reminders: {},
    appointments: [{ id:'demo', date:day(now+7*86400000), time:'10:30', specialty:'Antenatal follow-up|产检复诊|產檢覆診' }],
    recycle: [], messages: [],
  }
}
