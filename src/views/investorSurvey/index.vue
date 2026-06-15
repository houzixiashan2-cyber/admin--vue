<template>
  <div class="ma-content-block p-4 investor-survey-page">
    <a-result status="success" title="投资者问卷页面已就绪" subtitle="用于展示投资者作答结果与风险分层结果。">
      <template #extra>
        <a-space>
          <a-tag color="arcoblue">survey</a-tag>
          <a-tag color="green">risk-profile</a-tag>
        </a-space>
      </template>
    </a-result>
  </div>
</template>

<script setup>
</script>

<script>
export default { name: 'investorSurvey:index' }
</script>

<style scoped>
.investor-survey-page {
  min-height: 280px;
}
</style>
