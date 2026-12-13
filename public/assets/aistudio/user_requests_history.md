# 用户历史请求记录与进展

1. **排版与分页逻辑**：
   - 语文默写表、选择题、英语阅读生词默写均已实现“先铺满第一页，绝不提前拆页留白”的贪心排版。
   - 页面底部不足时自动填充考试级名句纠错区、重点字词批注栏或自测书写格。

2. **考点批注弹窗居中**：
   - 修复文言文批注弹窗位置，改为视口中央固定弹窗 (`fixed inset-0 z-[100] flex items-center justify-center`)。

3. **新增道法选择题工具**：
   - 建立 `/src/components/DaofaChoiceTool.tsx` 与 `/src/data/daofaChoiceData.ts`，支持目录、筛选与答案解析查看。
