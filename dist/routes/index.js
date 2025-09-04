import Router from '@koa/router';
const router = new Router();
router.get('/', (ctx) => {
    ctx.body = {
        message: 'Welcome to Dishes Koa API!',
        timestamp: new Date().toISOString()
    };
});
router.get('/dishes', (ctx) => {
    ctx.body = {
        dishes: [
            { id: 1, name: '宫保鸡丁', price: 38 },
            { id: 2, name: '麻婆豆腐', price: 28 },
            { id: 3, name: '水煮鱼', price: 58 }
        ]
    };
});
export { router };
//# sourceMappingURL=index.js.map