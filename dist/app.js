import Koa from 'koa';
import { router } from './routes/index.js';
const app = new Koa();
// 使用路由
app.use(router.routes());
app.use(router.allowedMethods());
// 基础中间件示例
app.use(async (ctx, next) => {
    console.log(`${ctx.method} ${ctx.url}`);
    await next();
});
const port = process.env.PORT || 9000;
app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
});
export default app;
//# sourceMappingURL=app.js.map