<!-- 官网首屏和工作台实拍，切换展示时只加载用户选择的原版画面。 -->
<script setup>
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { current, editor, sdk, tutorialEditions } from '../../../versions.mjs'
const {lang} = useData()
const en = computed(() => lang.value === 'en')
const root = computed(() => en.value ? '/en' : '')
const manual = computed(() => root.value + '/docs/' + current.id + '/')
const tr = (zh, us) => en.value ? us : zh
const preview = ref(null)
const active = ref(0)
const views = computed(() => [
  ['editor-overview', tr('场景搭建','Scene'), tr('从场景树选择物件，在视口里布局，在属性面板里微调。','Place objects in the viewport and fine-tune them in the Inspector.'), 'scene'],
  ['still-water-editing',tr('地形水域','Water'),tr('沿地形绘出湖岸，调节水位，在视口里查看水面与植被。','Paint a lake into the terrain, adjust its level and inspect the shoreline.'), 'terrain'],
  ['scene-animation-rendered',tr('场景动画','Animation'),tr('把物件的位置记在时间轴上，用两个关键帧做一座升降台。','Set two position keys on the timeline to build a working lift.'), 'timeline'],
  ['scene-animation-wireframe',tr('线框视图','Wireframe'),tr('切到线框视图，检查网格、遮挡和动画中的物件位置。','Inspect the mesh and track objects behind other geometry.'),'modeling']
])
const selected = computed(() => views.value[active.value])
const cards = computed(() => [
  [tr('实战教程','Tutorial'), tr('从一个立方体开始','Start with a cube'), tr('画出触发区域，走近平台，看它升起。','Draw a trigger and watch the platform rise as you approach.'),root.value+'/tutorials/'+tutorialEditions[0].id+'/'],
  [tr('使用手册','Manual'),tr('让角色动起来','Animate a character'),tr('创建人形，校正骨骼，检查蒙皮权重。','Create a humanoid, adjust the rig and check skin weights.'),manual.value+'character.html'],
  ['Feathrise SDK',tr('用 Rust 扩展工程','Extend your project with Rust'),tr('运行示例工程，把自己的插件装入 Bevy。','Run a sample project and add your own plugin to Bevy.'),root.value+'/api/'+sdk.tag+'/']
])
</script>

<template>
  <div class="landing">
    <section class="intro">
      <img class="landscape" src="/media/riverbend-runtime.webp" alt="" fetchpriority="high" />
      <div class="wrap">
        <a class="release" :href="editor+'/releases/tag/'+current.tag">
          <i></i>{{ current.tag }} <span>{{ tr('发行说明','Release notes') }} ↗</span>
        </a>
        <h1>Feathrise</h1>
        <p class="tagline">{{ tr('羽立 · 基于 Bevy 的开源 3D 编辑器','An open-source 3D editor built on Bevy') }}</p>
        <p class="lead">{{ tr('在同一个工作台里搭建场景、编辑模型、制作动画，直接运行自己的 Rust 工程。','Build scenes, edit models, create animations, and run your own Rust project in one workspace.') }}</p>
        <div class="actions">
          <a class="primary" :href="root+'/download/'">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>
            {{ tr('下载预览版','Get the preview') }}
          </a>
          <a class="ghost" :href="manual">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-2-2-6-2-10-2v15c4 0 8 0 10 2 2-2 6-2 10-2V4c-4 0-8 0-10 2v15"/></svg>
            {{ tr('使用手册','User manual') }}
          </a>
        </div>
        <button class="watch" @click="preview.showModal()">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4Z" fill="currentColor" stroke="none"/></svg>
          {{ tr('观看场景漫游','Watch scene tour') }}
        </button>
      </div>
    </section>

    <section class="wrap studio">
      <div class="panel-head">
        <h2>{{ tr('探索编辑器','Explore the editor') }}</h2>
        <div class="switcher" role="group" :aria-label="tr('编辑器截图','Editor screenshots')">
          <button v-for="([image,label],i) in views" :key="image" :aria-pressed="active===i" @click="active=i">{{ label }}</button>
        </div>
      </div>
      <figure>
        <a :href="'/media/'+selected[0]+'.webp'" target="_blank" rel="noopener">
          <img :src="'/media/'+selected[0]+'.webp'" :alt="selected[1]+' · '+selected[2]" />
        </a>
        <figcaption aria-live="polite">{{ selected[2] }} <a :href="manual+selected[3]+'.html'">{{ tr('查看操作','Read the guide') }} →</a></figcaption>
      </figure>
      <div class="paths">
        <a v-for="[label,title,note,to] in cards" :key="to" :href="to">
          <span>{{ label }} <b aria-hidden="true">↗</b></span>
          <h3>{{ title }}</h3><p>{{ note }}</p>
        </a>
      </div>
      <div class="more"><a :href="root+'/docs/'">{{ tr('查看所有版本的手册','Browse all manual editions') }} →</a></div>
    </section>
    <dialog ref="preview" :aria-label="tr('场景漫游','Scene tour')" @click.self="preview.close()">
      <form method="dialog"><button>{{ tr('关闭','Close') }} ×</button></form>
      <img loading="lazy" src="/media/riverbend-tour.webp" :alt="tr('河湾场景实机漫游','A tour of the river bend in the running project')" />
    </dialog>
  </div>
</template>
