<template>
  <AnimationFrame :slide="slide">
    <template #stage="{ currentStep }">
      <div class="vars-stage">
        
        <!-- 1. 顶部：题目区域（缩小体积，防止挤占动画空间） -->
        <div v-if="d.intro" class="intro-card" v-html="d.intro"></div>

        <!-- 2. 动画展示区（占满剩余高度） -->
        <div class="stage-content">
          
          <!-- 上半部分：天空掉落区（弹性空间） -->
          <div class="sky-area">
            <div 
              v-if="currentStep.source && currentStep.source.text"
              class="source-item anim-drop"
              :class="[
                `shape-${currentStep.source.shape || 'circle'}`,
                `color-${currentStep.source.color || 'gold'}`
              ]"
              :key="currentStep.source.text + '_src'"
            >
              {{ currentStep.source.text }}
            </div>
          </div>

          <!-- 下半部分：目标容器区（固定高度，水平居中） -->
          <div class="target-area">
            <div v-for="(box, idx) in containers" :key="box.id" class="box-wrapper">
              <div class="box-label">{{ box.label }}</div>
              <div 
                class="box-container" 
                :class="[ 
                  `theme-${box.theme || 'primary'}`, 
                  { 'is-pop': isPopping[box.id] } 
                ]"
              >
                <div 
                  class="value-text anim-flip" 
                  :key="displayValues[box.id] + '_val'"
                >
                  {{ displayValues[box.id] }}
                </div>
              </div>
              
              <!-- 运算符 -->
              <div v-if="box.op" class="inline-op">
                {{ box.op }}
              </div>
            </div>
          </div>

        </div>

      </div>
    </template>
  </AnimationFrame>
</template>

<script setup>
import { computed, watch, reactive } from "vue";
import AnimationFrame from "./AnimationFrame.vue";
import { useStep } from "@/composables/useStep";

const props = defineProps({ slide: { type: Object, required: true } });

const d = computed(() => props.slide.data || {});
const containers = computed(() => d.value.containers || []);
const steps = computed(() => d.value.steps || []);

const { current } = useStep();
const currentIndex = computed(() => Math.max(0, Math.min(current.value - 1, steps.value.length - 1)));
const currentStep = computed(() => steps.value[currentIndex.value] || {});

const displayValues = reactive({});
const isPopping = reactive({});

containers.value.forEach(box => {
  displayValues[box.id] = currentStep.value[box.id] || "0";
  isPopping[box.id] = false;
});

let animTimer = null;

watch(currentIndex, (newIdx, oldIdx) => {
  if (animTimer) clearTimeout(animTimer);

  if (newIdx <= oldIdx) {
    containers.value.forEach(box => {
      displayValues[box.id] = currentStep.value[box.id];
      isPopping[box.id] = false;
    });
    return;
  }

  let needsDelay = false;
  containers.value.forEach(box => {
    const targetVal = currentStep.value[box.id];
    const oldVal = displayValues[box.id];

    if (currentStep.value.source && targetVal !== oldVal) {
      isPopping[box.id] = true;
      needsDelay = true;
    } else {
      displayValues[box.id] = targetVal;
    }
  });

  if (needsDelay) {
    animTimer = setTimeout(() => {
      containers.value.forEach(box => {
        displayValues[box.id] = currentStep.value[box.id];
      });
      animTimer = setTimeout(() => {
        containers.value.forEach(box => {
          isPopping[box.id] = false;
        });
      }, 400);
    }, 500);
  }
});
</script>

<style scoped>
/* ================= 全局布局 ================= */
.vars-stage {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 16px 20px; /* 缩小外边距 */
}

/* 1. 顶部题干 */
.intro-card {
  flex-shrink: 0;
  padding: 12px 16px;
  background: var(--primary-soft);
  border-left: 4px solid var(--primary);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  font-size: calc(15px * var(--font-scale)); /* 缩小字号 */
  line-height: 1.5;
  color: var(--text-main);
  margin-bottom: 12px;
  max-height: 110px; /* 限制最大高度，防止过长导致下方被挤压 */
  overflow-y: auto;
}

/* 2. 动画主体区域 */
.stage-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0; /* 关键：允许内部 flex 子项压缩 */
}

/* 天空区（自动撑开，金币从顶部掉落） */
.sky-area {
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 10px;
}

/* 掉落物 */
.source-item {
  width: 80px;  /* 从 90 缩小到 80 */
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-code);
  font-size: calc(36px * var(--font-scale));
  font-weight: 900;
  color: #fff;
  border: 3px solid #fff;
  box-shadow: 0 8px 16px rgba(0,0,0,0.15);
}

.shape-circle { border-radius: 50%; }
.shape-square { border-radius: 12px; }

.color-gold { background: linear-gradient(145deg, #ffd700, #ffaa00); box-shadow: 0 8px 16px rgba(255,170,0,0.4); }
.color-blue { background: linear-gradient(145deg, #4a8bff, #165dff); box-shadow: 0 8px 16px rgba(22,93,255,0.4); }
.color-green { background: linear-gradient(145deg, #67e8a0, #00b42a); box-shadow: 0 8px 16px rgba(0,180,42,0.4); }

/* ================= 目标容器区 ================= */
.target-area {
  flex-shrink: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 24px;
  padding-bottom: 10px;
}

.box-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
}

.box-label {
  font-size: calc(16px * var(--font-scale));
  font-weight: 800;
  color: var(--text-sub);
}

.box-container {
  width: 130px;  /* 从 180 大幅缩小到 130 */
  height: 130px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
  border: 4px solid var(--card-border);
  box-shadow: inset 0 4px 12px rgba(0,0,0,0.05), 0 8px 20px rgba(0,0,0,0.08);
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.theme-primary { border-color: #b8cfff; background: linear-gradient(180deg, #f0f6ff, #e0ebff); color: var(--primary); }
.theme-accent { border-color: #ffd4b0; background: linear-gradient(180deg, #fff7ed, #ffe8d1); color: var(--accent); }

.box-container.is-pop {
  transform: scale(0.92);
  border-color: var(--accent);
  box-shadow: 0 0 0 8px rgba(255, 122, 0, 0.2), inset 0 4px 12px rgba(0,0,0,0.1);
}

.value-text {
  font-family: var(--font-code);
  font-size: calc(48px * var(--font-scale)); /* 缩小字体 */
  font-weight: 900;
}

.inline-op {
  position: absolute;
  right: -20px;
  bottom: 45px;
  font-size: 28px;
  font-weight: 900;
  color: var(--text-dim);
}

/* ================= 纯 CSS 动画 ================= */
.anim-drop {
  animation: drop-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
@keyframes drop-in {
  0% { transform: translateY(-150px) scale(0.5); opacity: 0; }
  60% { transform: translateY(10px) scale(1.1); opacity: 1; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
}

.anim-flip {
  animation: flip-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
@keyframes flip-in {
  0% { opacity: 0; transform: translateY(-20px) scale(0.8); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
</style>