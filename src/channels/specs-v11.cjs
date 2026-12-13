// Wave 4 (Ch25-Ch28) static channel specifications (kept separate from registry.cjs to honor Law 2 size cap)
'use strict';

function buildV11ChannelSpecs({ defineSpec, resolveChannelLocaleSig }) {
  return [
    defineSpec({
      id: 'composerDrafts', channelNumber: 25, order: 250, tier: 'addon', topLevelPack: true,
      label: 'Composer Draft Persistence', configKeys: ['composerDrafts', 'language'],
      files: ['vendor/composer-drafts/composer-drafts-dom.js', 'vendor/composer-drafts/composer-drafts-client.js'],
      mountGlobal: '__agPrismComposerDrafts', respectSkippedByLiveCfg: true, tracksSkippedNonHost: true, budgetBytes: 36 * 1024,
      probeLines: [
        "hasComposerDrafts: Boolean((window.__agPrismComposerDrafts || globalThis.__agPrismComposerDrafts) && !(window.__agPrismComposerDrafts || globalThis.__agPrismComposerDrafts).getDebugState?.()?.destroyed)",
        "composerDraftsCodeHash: String((window.__agPrismComposerDrafts || globalThis.__agPrismComposerDrafts)?.__prismCodeHash || '')",
      ],
      fieldOverrides: {
        skippedField: 'composerDraftsSkipped',
        cdpShouldFn: 'shouldEnableComposerDrafts',
        cdpBuildFn: 'buildComposerDraftsChannel',
        cdpRemoveConst: 'COMPOSER_DRAFTS_REMOVE_EXPRESSION',
      },
      defaultShouldEnable: (cfg) => cfg?.composerDrafts === 'on' || cfg?.composerDrafts === true,
      cfgSig: (cfg) => (cfg?.composerDrafts === 'on' || cfg?.composerDrafts === true ? 'on' : 'off'),
    }),
    defineSpec({
      id: 'hostPerf', channelNumber: 26, order: 260, tier: 'runtime', topLevelPack: true, staticRuntimePack: true,
      label: 'Host Performance Accelerator', configKeys: ['hostPerf', 'motionLevel', 'performanceMode'],
      files: ['src/runtime/host-perf-accelerator.js', 'src/runtime/host-media-reclaim.js'],
      mountGlobal: '__agPrismHostPerf', respectSkippedByLiveCfg: true, tracksSkippedNonHost: true, budgetBytes: 32 * 1024,
      probeLines: [
        "hasHostPerf: Boolean((window.__agPrismHostPerf || globalThis.__agPrismHostPerf) && !(window.__agPrismHostPerf || globalThis.__agPrismHostPerf).getDebugState?.()?.destroyed)",
        "hostPerfCodeHash: String((window.__agPrismHostPerf || globalThis.__agPrismHostPerf)?.__prismCodeHash || '')",
      ],
      fieldOverrides: {
        skippedField: 'hostPerfSkipped',
        cdpShouldFn: 'shouldEnableHostPerf',
        cdpBuildFn: 'buildHostPerfChannel',
        cdpRemoveConst: 'HOST_PERF_REMOVE_EXPRESSION',
      },
      defaultShouldEnable: (cfg) => cfg?.hostPerf !== 'off' && cfg?.hostPerf !== false,
      cfgSig: (cfg) => (cfg?.hostPerf === 'off' || cfg?.hostPerf === false ? 'off' : `on:${String(cfg?.performanceMode || 'balanced')}`),
    }),
    defineSpec({
      id: 'codexFlow', channelNumber: 27, order: 270, tier: 'addon', topLevelPack: true,
      label: 'Codex Flow & Inline Gallery', configKeys: ['codexFlow', 'language', 'motionLevel', 'performanceMode'],
      files: [
        'src/runtime/host-ls-bridge.js',
        'vendor/codex-flow/codex-flow-i18n.js',
        'vendor/codex-flow/codex-flow-styles.js',
        'vendor/codex-flow/codex-flow-gallery.js',
        'vendor/codex-flow/codex-flow-inline.js',
        'vendor/codex-flow/codex-flow-antifrustration.js',
        'vendor/codex-flow/codex-flow-customizations-nav.js',
        'vendor/codex-flow/codex-flow-client.js',
      ],
      mountGlobal: '__agPrismCodexFlow', respectSkippedByLiveCfg: true, tracksSkippedNonHost: true, budgetBytes: 128 * 1024,
      probeLines: [
        "hasCodexFlow: Boolean((window.__agPrismCodexFlow || globalThis.__agPrismCodexFlow) && !(window.__agPrismCodexFlow || globalThis.__agPrismCodexFlow).getDebugState?.()?.destroyed)",
        "codexFlowCodeHash: String((window.__agPrismCodexFlow || globalThis.__agPrismCodexFlow)?.__prismCodeHash || '')",
      ],
      fieldOverrides: {
        skippedField: 'codexFlowSkipped',
        cdpShouldFn: 'shouldEnableCodexFlow',
        cdpBuildFn: 'buildCodexFlowChannel',
        cdpRemoveConst: 'CODEX_FLOW_REMOVE_EXPRESSION',
      },
      defaultShouldEnable: (cfg) => cfg?.codexFlow === 'on' || cfg?.codexFlow === true,
      cfgSig: (cfg) => (cfg?.codexFlow === 'on' || cfg?.codexFlow === true ? `on:${resolveChannelLocaleSig(cfg)}` : 'off'),
    }),
    defineSpec({
      id: 'sideStage', channelNumber: 28, order: 280, tier: 'addon', topLevelPack: true,
      label: 'Side Stage Fullscreen & Visual Annotation', configKeys: ['sideStage', 'sideStageMiniPod', 'language', 'motionLevel', 'performanceMode'],
      files: [
        'src/runtime/host-ls-bridge.js',
        'src/runtime/annotation-basket.js',
        'vendor/side-stage/side-stage-i18n.js',
        'vendor/side-stage/side-stage-styles.js',
        'vendor/side-stage/side-stage-capture.js',
        'vendor/side-stage/side-stage-client.js',
      ],
      mountGlobal: '__agPrismSideStage', respectSkippedByLiveCfg: true, tracksSkippedNonHost: true, budgetBytes: 80 * 1024,
      probeLines: [
        "hasSideStage: Boolean((window.__agPrismSideStage || globalThis.__agPrismSideStage) && !(window.__agPrismSideStage || globalThis.__agPrismSideStage).getDebugState?.()?.destroyed)",
        "sideStageCodeHash: String((window.__agPrismSideStage || globalThis.__agPrismSideStage)?.__prismCodeHash || '')",
      ],
      fieldOverrides: {
        skippedField: 'sideStageSkipped',
        cdpShouldFn: 'shouldEnableSideStage',
        cdpBuildFn: 'buildSideStageChannel',
        cdpRemoveConst: 'SIDE_STAGE_REMOVE_EXPRESSION',
      },
      defaultShouldEnable: (cfg) => cfg?.sideStage === 'on' || cfg?.sideStage === true,
      cfgSig: (cfg) => (cfg?.sideStage === 'on' || cfg?.sideStage === true ? `on:${cfg?.sideStageMiniPod === 'on' ? 'pod' : 'nopod'}:${resolveChannelLocaleSig(cfg)}` : 'off'),
    }),
  ];
}

module.exports = { buildV11ChannelSpecs };
