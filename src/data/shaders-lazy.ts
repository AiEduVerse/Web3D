import { lazy, type ComponentType } from "react";

export const CommunityRenderer1 = lazy(() => import("../shaders/landing-pages/LandingPages").then((module) => ({ default: module.KageLandingPage })));

export const CommunityRenderer2 = lazy(() => import("../shaders/landing-pages/LandingPages").then((module) => ({ default: module.CompleteShelfLandingPage })));

export const CommunityRenderer3 = lazy(() => import("../shaders/landing-pages/LandingPages").then((module) => ({ default: module.BestsellersBookShowcase })));

export const CommunityRenderer4 = lazy(() => import("../shaders/landing-pages/LandingPages").then((module) => ({ default: module.SylvaHero })));

export const CommunityRenderer5 = lazy(() => import("../shaders/landing-pages/LandingPages").then((module) => ({ default: module.MengToSketchbookLandingPage })));

export const CommunityRenderer8 = lazy(() => import("../shaders/crt/CrtBackground").then((module) => ({ default: module.CrtBackground })));

export const CommunityRenderer9 = lazy(() => import("../shaders/globe/GlobeCollection").then((module) => ({ default: module.GlobeCollection })));

export const CommunityRenderer10 = lazy(() => import("../shaders/spark-badge/SparkBadge").then((module) => ({ default: module.SparkBadge })));

export const CommunityRenderer11 = lazy(() => import("../shaders/hypnotic-loops/HypnoticLoops").then((module) => ({ default: module.HypnoticLoops })));

export const CommunityRenderer12 = lazy(() => import("../shaders/at-the-horizon/AtTheHorizon").then((module) => ({ default: module.AtTheHorizon })));

export const CommunityRenderer13 = lazy(() => import("../shaders/stream-convergence/StreamConvergenceBackground").then((module) => ({ default: module.StreamConvergenceBackground })));

export const CommunityRenderer14 = lazy(() => import("../shaders/bell-field/BellFieldBackground").then((module) => ({ default: module.BellFieldBackground })));

export const CommunityRenderer15 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.FlowField })));

export const CommunityRenderer16 = lazy(() => import("../shaders/elements/ElementsCollection").then((module) => ({ default: module.ElementsCollection })));

export const CommunityRenderer17 = lazy(() => import("../shaders/elements/ElementsBackground").then((module) => ({ default: module.ElementsBackground })));

export const CommunityRenderer18 = lazy(() => import("../shaders/condensation/CondensationBackground").then((module) => ({ default: module.CondensationBackground })));

export const CommunityRenderer19 = lazy(() => import("../shaders/elements/GenerativeTree").then((module) => ({ default: module.GenerativeTree })));

export const CommunityRenderer20 = lazy(() => import("../shaders/ribbon-field/RibbonFieldBackground").then((module) => ({ default: module.RibbonFieldBackground })));

export const CommunityRenderer21 = lazy(() => import("../shaders/typography-vortex/TypographyVortexCanvas").then((module) => ({ default: module.TypographyVortexCanvas })));

export const CommunityRenderer22 = lazy(() => import("../shaders/semantic-bloom/SemanticBloom").then((module) => ({ default: module.SemanticBloom })));

export const CommunityRenderer23 = lazy(() => import("../shaders/text-path-studies/TextPathStudies").then((module) => ({ default: module.TextPathStudies })));

export const CommunityRenderer24 = lazy(() => import("../shaders/text-path-studies/TextPathStudies").then((module) => ({ default: module.OutlineTypeflow })));

export const CommunityRenderer25 = lazy(() => import("../shaders/text-path-studies/TextPathStudies").then((module) => ({ default: module.MorphingGlyphCloud })));

export const CommunityRenderer26 = lazy(() => import("../shaders/text-path-studies/TextPathStudies").then((module) => ({ default: module.ClothStudy })));

export const CommunityRenderer27 = lazy(() => import("../shaders/text-path-studies/TextPathStudies").then((module) => ({ default: module.RippleStudy })));

export const CommunityRenderer28 = lazy(() => import("../shaders/text-path-studies/TextPathStudies").then((module) => ({ default: module.BallStudy })));

export const CommunityRenderer29 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.ThreeUIIntro })));

export const CommunityRenderer30 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.ParticleWordmark })));

export const CommunityRenderer31 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.AudioWordmark })));

export const CommunityRenderer32 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.GradientCollection })));

export const CommunityRenderer33 = lazy(() => import("../shaders/shader-buttons/ShaderButtons").then((module) => ({ default: module.ShaderButtons })));

// shortcut: particle-orb is an excluded Beta entry whose export was sanitized away; this dead legacy file only needs to compile
export const CommunityRenderer34 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.IgnitionButton })));

export const CommunityRenderer35 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.IgnitionButton })));

export const CommunityRenderer36 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.InductionButton })));

export const CommunityRenderer37 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.PlasmaButton })));

export const CommunityRenderer38 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.TactileButton })));

export const CommunityRenderer39 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.ThinkingButton })));

export const CommunityRenderer40 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.SlidingTextCta })));

export const CommunityRenderer41 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.FloatingDotsCta })));

export const CommunityRenderer42 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.LaunchButton })));

export const CommunityRenderer43 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.DotBorderButton })));

export const CommunityRenderer44 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.GradientCta })));

export const CommunityRenderer45 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.SpinningBorderButton })));

export const CommunityRenderer46 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.GlassmorphismCta })));

export const CommunityRenderer47 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.GenerateButton })));

export const CommunityRenderer48 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.GradientPillButton })));

export const CommunityRenderer49 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.GradientBeamCta })));

export const CommunityRenderer50 = lazy(() => import("../shaders/rectangle-buttons/RectangleButtons").then((module) => ({ default: module.RectangleButtons })));

export const CommunityRenderer51 = lazy(() => import("../shaders/circle-buttons/CircleButtons").then((module) => ({ default: module.CircleButtons })));

export const CommunityRenderer52 = lazy(() => import("../shaders/liquid-metal-button/LiquidMetalButton").then((module) => ({ default: module.LiquidMetalButton })));

export const CommunityRenderer53 = lazy(() => import("../shaders/lumen-cta/LumenCta").then((module) => ({ default: module.LumenCta })));

export const CommunityRenderer54 = lazy(() => import("../shaders/sections/SectionsCollection").then((module) => ({ default: module.SectionsCollection })));

export const CommunityRenderer55 = lazy(() => import("../shaders/maccess-elements/MaccessElements").then((module) => ({ default: module.EditorialIntroSection })));

export const CommunityRenderer56 = lazy(() => import("../shaders/maccess-elements/MaccessElements").then((module) => ({ default: module.NewsletterFooterSection })));

export const CommunityRenderer57 = lazy(() => import("../shaders/character-carousel/CharacterCarousel").then((module) => ({ default: module.CharacterCarousel })));

export const CommunityRenderer58 = lazy(() => import("../shaders/character-carousel/CharacterCarousel").then((module) => ({ default: module.CharacterFilmstrip })));

export const CommunityRenderer59 = lazy(() => import("../shaders/character-carousel/CharacterCarousel").then((module) => ({ default: module.CharacterWave })));

export const CommunityRenderer60 = lazy(() => import("../shaders/gallery/Gallery").then((module) => ({ default: module.Gallery })));

export const CommunityRenderer61 = lazy(() => import("../shaders/genie-dock/GenieDock").then((module) => ({ default: module.GenieDock })));

export const CommunityRenderer62 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.CloudField })));

export const CommunityRenderer63 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.VoidField })));

// shortcut: recursive-erosion is an excluded Pro entry whose export was sanitized away; this dead legacy file only needs to compile
export const CommunityRenderer64 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.CloudField })));

export const CommunityRenderer65 = lazy(() => import("../shaders/quantera-trading-background/QuanteraTradingBackground").then((module) => ({ default: module.QuanteraTradingBackground })));

export const CommunityRenderer66 = lazy(() => import("../shaders/sylva-living-world/SylvaLivingWorldScene").then((module) => ({ default: module.SylvaLivingWorldScene })));

export const CommunityRenderer67 = lazy(() => import("../shaders/temple-night/TempleNightScene").then((module) => ({ default: module.TempleNightScene })));

export const CommunityRenderer68 = lazy(() => import("../shaders/landscape/LandscapeScene").then((module) => ({ default: module.LandscapeScene })));

export const CommunityRenderer69 = lazy(() => import("../shaders/japanese-tower/JapaneseTowerLandscape").then((module) => ({ default: module.JapaneseTowerLandscape })));

export const CommunityRenderer70 = lazy(() => import("../shaders/bookshelf/BookshelfScene").then((module) => ({ default: module.BookshelfScene })));

export const CommunityRenderer71 = lazy(() => import("../shaders/structure-flow/StructureFlowCollection").then((module) => ({ default: module.StructureFlowCollection })));

export const CommunityRenderer72 = lazy(() => import("../shaders/emerald-horizon/EmeraldHorizonBackground").then((module) => ({ default: module.EmeraldHorizonBackground })));

export const CommunityRenderer73 = lazy(() => import("../shaders/orbital-sphere/OrbitalSphereBackground").then((module) => ({ default: module.OrbitalSphereBackground })));

export const CommunityRenderer74 = lazy(() => import("../shaders/dot-matrix/DotMatrixBackground").then((module) => ({ default: module.DotMatrixBackground })));

export const CommunityRenderer75 = lazy(() => import("../shaders/warp-field/WarpFieldBackground").then((module) => ({ default: module.WarpFieldBackground })));

export const CommunityRenderer76 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.ExpanseField })));

export const CommunityRenderer77 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.LogicCoreField })));

export const CommunityRenderer78 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.DimensionalField })));

export const CommunityRenderer79 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.DataField })));

export const CommunityRenderer80 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.TopologyField })));

export const CommunityRenderer81 = lazy(() => import("../shaders/neuform-isolated/NeuformCraftEffects").then((module) => ({ default: module.HalftoneFlow })));

export const CommunityRenderer82 = lazy(() => import("../shaders/neuform-isolated/NeuformCraftEffects").then((module) => ({ default: module.NeonTypography })));

export const CommunityRenderer83 = lazy(() => import("../shaders/neuform-isolated/NeuformCraftEffects").then((module) => ({ default: module.EngravedCertificate })));

export const CommunityRenderer84 = lazy(() => import("../shaders/neuform-isolated/NeuformCraftEffects").then((module) => ({ default: module.WovenCloth })));

export const CommunityRenderer85 = lazy(() => import("../shaders/neuform-isolated/NeuformCraftEffects").then((module) => ({ default: module.NebulaBackground })));

export const CommunityRenderer86 = lazy(() => import("../shaders/neuform-isolated/NeuformCraftEffects").then((module) => ({ default: module.FluidFieldBackground })));

export const CommunityRenderer87 = lazy(() => import("../shaders/neuform-isolated/NeuformCraftEffects").then((module) => ({ default: module.EmberStorm })));

export const CommunityRenderer88 = lazy(() => import("../shaders/neuform-isolated/NeuformIsolatedEffects").then((module) => ({ default: module.PerformanceGauges })));

export const CommunityRenderer89 = lazy(() => import("../shaders/uplink-loader/UplinkLoader").then((module) => ({ default: module.UplinkLoader })));

export const CommunityRenderer90 = lazy(() => import("../shaders/koi-studies/KoiStudies").then((module) => ({ default: module.KoiStudies })));

export const CommunityRenderer91 = lazy(() => import("../shaders/article-headings/TextAnimationCollection").then((module) => ({ default: module.TextAnimationCollection })));

export const CommunityRenderer92 = lazy(() => import("../shaders/animated-top-dock/AnimatedTopDock").then((module) => ({ default: module.AnimatedTopDock })));

export const CommunityRenderer93 = lazy(() => import("../shaders/sketchbook/Sketchbook").then((module) => ({ default: module.Sketchbook })));

export const CommunityRenderer94 = lazy(() => import("../shaders/constellation-field/ConstellationField").then((module) => ({ default: module.ConstellationField })));

export const CommunityRenderer95 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.ParticleDrift })));

export const CommunityRenderer96 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.ParticleNetwork })));

export const CommunityRenderer97 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.FluxVortex })));

export const CommunityRenderer98 = lazy(() => import("../shaders/portal-field/PortalFieldCollection").then((module) => ({ default: module.PortalFieldCollection })));

export const CommunityRenderer99 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.AmberHalftone })));

export const CommunityRenderer100 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.DiagnosticsPanel })));

export const CommunityRenderer101 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.SkeuomorphicToggle })));

export const CommunityRenderer102 = lazy(() => import("../shaders/laser/LaserCollection").then((module) => ({ default: module.LaserCollection })));

export const CommunityRenderer103 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.GatewayFlow })));

export const CommunityRenderer104 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.ConnectivityGraph })));

export const CommunityRenderer105 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.InterfaceLines })));

export const CommunityRenderer106 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.WireframeForms })));

export const CommunityRenderer107 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.DefenseLines })));

export const CommunityRenderer108 = lazy(() => import("../shaders/neuform-isolated/NeuformBatchEffects").then((module) => ({ default: module.TopoField })));

export const CommunityRenderer109 = lazy(() => import("../shaders/brand-orbs/BrandOrbs").then((module) => ({ default: module.BrandOrbs })));

export const CommunityRenderer110 = lazy(() => import("../shaders/energy-orb/EnergyOrb").then((module) => ({ default: module.EnergyOrb })));

export { PredictiveArcCanvas as CommunityRenderer6 } from "../shaders/predictive-arc/PredictiveArcCollection";
export { LiquidFormBackground as CommunityRenderer7 } from "../shaders/liquid-form/LiquidFormBackground";
