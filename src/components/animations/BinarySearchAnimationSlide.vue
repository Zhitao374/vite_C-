<template>
  <AnimationFrame :slide="slide">
    <template #stage="{ currentStep }">
      <div class="bs-stage">
        <!-- 目标提示（仅二分查找模式显示） -->
        <div v-if="mode === 'binary'" class="target-badge">
          🎯 目标 = <b>{{ target }}</b>
        </div>
        <!-- 回文判断提示（仅回文模式显示） -->
        <div v-else-if="mode === 'two-pointer' && currentStep.result" class="target-badge" :class="currentStep.result === 'Yes' ? 'is-ok' : 'is-fail'">
          判断结果：<b>{{ currentStep.result }}</b>
        </div>

        <!-- 元素行 -->
        <div class="cells">
          <div
            v-for="(item, i) in items"
            :key="item.id || i"
            class="cell"
            :class="{
              'is-active': isHighlighted(i, currentStep),
              'is-out': isOutOfRange(i, currentStep),
              'is-in-range': isInRange(i, currentStep),
              'is-matched': isMatched(i, currentStep),
              'is-mismatch': isMismatch(i, currentStep)
            }"
          >
            <!-- 字符值（支持 {value} 或 {label} 或 直接字符） -->
            <div class="cell-value">{{ item.value ?? item.label ?? item }}</div>
            
            <!-- 下标 -->
            <div class="cell-index">[{{ i }}]</div>

            <!-- 标记：L (左指针) -->
            <div v-if="i === currentStep.left" class="marker marker-left">
              L
            </div>
            <!-- 标记：R (右指针) -->
            <div v-if="i === currentStep.right" class="marker marker-right">
              R
            </div>
            <!-- 标记：M (中点，仅二分查找显示) -->
            <div v-if="mode === 'binary' && i === currentStep.mid" class="marker marker-mid">M</div>
          </div>
        </div>
      </div>
    </template>
  </AnimationFrame>
</template>

<script setup>
import { computed } from "vue";
import AnimationFrame from "./AnimationFrame.vue";
import { useStep } from "@/composables/useStep";

const props = defineProps({ slide: { type: Object, required: true } });

// 模式：'binary' (二分查找) 或 'two-pointer' (双指针)
const mode = computed(() => props.slide.data?.mode || "binary");
const items = computed(() => props.slide.data?.items || []);
const target = computed(() => props.slide.data?.target || 0);

const { current } = useStep();
const steps = computed(() => props.slide.data?.steps || []);

const currentIndex = computed(() =>
  Math.max(0, Math.min(current.value - 1, steps.value.length - 1)),
);
const currentStep = computed(
  () =>
    steps.value[currentIndex.value] || {
      left: 0,
      right: items.value.length - 1,
      mid: -1,
    },
);

// === 状态判断逻辑 ===

function isHighlighted(i, step) {
  if (mode.value === "binary") {
    return i === step.mid;
  }
  // 双指针模式：L 和 R 同时高亮
  return i === step.left || i === step.right;
}

function isOutOfRange(i, step) {
  if (mode.value === "two-pointer") {
    // 双指针模式下，已经走过（匹配过）的字符变暗
    return i < step.left || i > step.right;
  }
  // 二分查找模式：区间外的变暗
  return i < step.left || i > step.right;
}

function isInRange(i, step) {
  return i >= step.left && i <= step.right;
}

// 仅双指针模式：匹配成功（绿色）
function isMatched(i, step) {
  if (mode.value !== "two-pointer") return false;
  return i < step.left || i > step.right;
}

// 仅双指针模式：匹配失败（红色抖动）
function isMismatch(i, step) {
  if (mode.value !== "two-pointer" || !step.mismatch) return false;
  return i === step.left || i === step.right;
}
</script>

<style scoped>
.bs-stage {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;
  padding: 20px;
}

.target-badge {
  padding: 8px 20px;
  background: linear-gradient(90deg, var(--accent-soft), #fff);
  border: 2px solid rgba(255, 122, 0, 0.3);
  border-radius: 999px;
  font-size: calc(18px * var(--font-scale));
  color: var(--text-sub);
  animation: fade-in 0.4s ease;
}
.target-badge b {
  color: var(--accent);
  font-family: var(--font-code);
  font-size: calc(22px * var(--font-scale));
}

.target-badge.is-ok { border-color: var(--success); background: var(--success-soft); color: var(--success); }
.target-badge.is-fail { border-color: var(--error); background: var(--error-soft); color: var(--error); }

.cells {
  display: flex;
  gap: 10px;
  align-items: flex-end;
}

.cell {
  position: relative;
  width: 64px;
  height: 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: var(--font-code);
  font-weight: 800;
  color: #fff;
  background: linear-gradient(180deg, #8ab8ff, #4a8bff);
  border-radius: 10px;
  box-shadow: 0 3px 8px rgba(22, 93, 255, 0.2);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.cell-value {
  font-size: calc(22px * var(--font-scale));
}

.cell-index {
  font-size: calc(12px * var(--font-scale));
  opacity: 0.7;
  margin-top: 2px;
}

/* 已排除 / 已匹配（变暗） */
.cell.is-out {
  opacity: 0.25;
  transform: scale(0.85);
  filter: grayscale(0.8);
}

/* 当前高亮（L和R 或 M） */
.cell.is-active {
  background: linear-gradient(180deg, #ffc078, #ff7a00);
  box-shadow:
    0 0 0 5px rgba(255, 122, 0, 0.4),
    0 8px 22px rgba(255, 122, 0, 0.4);
  transform: translateY(-6px) scale(1.1);
  z-index: 10;
}

/* 双指针模式：已匹配成功（绿色） */
.cell.is-matched {
  background: linear-gradient(180deg, #86e0a4, #00b42a);
  opacity: 0.4;
  box-shadow: 0 2px 6px rgba(0, 180, 42, 0.2);
}

/* 双指针模式：匹配失败（红色抖动） */
.cell.is-mismatch {
  background: linear-gradient(180deg, #ff8080, #f53f3f);
  box-shadow:
    0 0 0 5px rgba(245, 63, 63, 0.4),
    0 8px 22px rgba(245, 63, 63, 0.4);
  transform: translateY(-6px) scale(1.1);
  z-index: 10;
  animation: shake 0.4s ease;
}

/* 标记 L/R/M */
.marker {
  position: absolute;
  bottom: -28px;
  font-family: var(--font-code);
  font-size: calc(14px * var(--font-scale));
  font-weight: 800;
  letter-spacing: 1px;
}
.marker-left { color: #4a8bff; left: 0; }
.marker-right { color: #4a8bff; right: 0; }
.marker-mid { color: var(--accent); top: -28px; left: 50%; transform: translateX(-50%); }

@keyframes shake {
  0%, 100% { transform: translateY(-6px) scale(1.1) rotate(0); }
  25% { transform: translateY(-6px) scale(1.1) rotate(-5deg); }
  75% { transform: translateY(-6px) scale(1.1) rotate(5deg); }
}
@keyframes fade-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>