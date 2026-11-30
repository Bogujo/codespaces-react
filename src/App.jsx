import './App.css';
import { useRef, useState } from 'react';

const characters = [
  {
    id: 'outis',
    name: 'Outis',
    title: 'The Middle',
    faction: 'The Middle',
    portrait: '/outis/idle.gif',
    heading: 'MIDDLE',
    categories: [
      {
        id: 'idle',
        label: 'Idle',
        actions: [
          { id: 'idle-normal', label: 'Normal', src: '/outis/idle.gif', type: 'image' },
          { id: 'idle-first-seal', label: '1st Seal', src: '/outis/idle-first-seal.gif', type: 'image' },
          { id: 'idle-second-seal', label: '2nd Seal', src: '/outis/idle-second-seal.gif', type: 'image' },
          { id: 'idle-lavateinn', label: 'Laevateinn', src: '/outis/idle-lavateinn.gif', type: 'image' },
        ],
      },
      {
        id: 'skills',
        label: 'Skills',
        actions: [
          { id: 'skill-1', label: 'Skill 1', number: '1', src: '/outis/skill1.gif', type: 'image' },
          { id: 'skill-2', label: 'Skill 2', number: '2', src: '/outis/skill2.gif', type: 'image' },
          { id: 'skill-3', label: 'Skill 3', number: '3', src: '/outis/skill3.gif', type: 'image' },
        ],
      },
      { id: 'acquisition', label: 'Acquisition', actions: [{ id: 'acquisition', label: 'Acquisition', src: '/outis/acquisition.mp4', type: 'video' }] },
      { id: 'uptie', label: 'Uptie III', actions: [{ id: 'uptie', label: 'Uptie III', src: '/outis/uptie.mp4', type: 'video' }] },
      {
        id: 'combat',
        label: 'Combat',
        actions: [
          { id: 'hurt', label: 'Hurt', src: '/outis/hurt.png', type: 'image' },
          { id: 'evade', label: 'Evade', src: '/outis/evade.png', type: 'image' },
          { id: 'guard', label: 'Guard', src: '/outis/guard.png', type: 'image' },
          { id: 'moving', label: 'Moving', src: '/outis/moving.png', type: 'image' },
          { id: 'defense-a', label: 'Defense A', src: '/outis/defense-a.mp4', type: 'video' },
          { id: 'defense-b', label: 'Defense B', src: '/outis/defense-b.mp4', type: 'video' },
        ],
      },
    ],
  },
  {
    id: 'meursault',
    name: 'Meursault',
    title: 'Blade Lineage',
    faction: 'Blade Lineage',
    portrait: '/outis/meursault/idle.gif',
    fallback: '/outis/meursault/idle.gif',
    heading: 'BLADE LINEAGE',
    categories: [
      {
        id: 'idle',
        label: 'Idle',
        actions: [
          { id: 'idle-animation', label: 'Idle Animation', src: '/outis/meursault/idle.gif', type: 'image' },
          { id: 'idle-sprite', label: 'Idle Sprite', src: '/outis/meursault/idle-sprite.png', type: 'image' },
        ],
      },
      {
        id: 'skills',
        label: 'Skills',
        actions: [
          { id: 'skill-1', label: 'Draw of the Sword', number: '1', src: '/outis/meursault/skill1.mp4', type: 'video' },
          { id: 'skill-2', label: 'Acupuncture', number: '2', src: '/outis/meursault/skill2.mp4', type: 'video' },
          { id: 'skill-3', label: 'Yield My Flesh', number: '3', src: '/outis/meursault/skill3.mp4', type: 'video' },
        ],
      },
      {
        id: 'acquisition',
        label: 'Acquisition',
        actions: [
          { id: 'acquisition', label: 'Acquisition Video', src: '/outis/meursault/acquisition.mp4', type: 'video' },
          { id: 'acquisition-still', label: 'Acquisition Still', src: '/outis/meursault/acquisition-still.jpg', type: 'image' },
          { id: 'teaser', label: 'Teaser', src: '/outis/meursault/teaser.jpg', type: 'image' },
        ],
      },
      {
        id: 'uptie',
        label: 'Uptie III',
        actions: [{ id: 'uptie', label: 'Uptie III', src: '/outis/meursault/uptie.mp4', type: 'video' }],
      },
      {
        id: 'combat',
        label: 'Combat',
        actions: [
          { id: 'hurt', label: 'Hurt', src: '/outis/meursault/hurt.png', type: 'image' },
          { id: 'evade', label: 'Evade', src: '/outis/meursault/evade.png', type: 'image' },
          { id: 'guard', label: 'Guard', src: '/outis/meursault/guard.png', type: 'image' },
          { id: 'moving', label: 'Moving', src: '/outis/meursault/moving.png', type: 'image' },
          { id: 'defense-1', label: 'Defense', src: '/outis/meursault/defense1.mp4', type: 'video' },
          { id: 'defense-2', label: 'Defense 2', src: '/outis/meursault/defense2.mp4', type: 'video' },
        ],
      },
    ],
  },
  {
    id: 'thumb-capo-meursault',
    name: 'Meursault',
    title: 'The Thumb East Capo IIII',
    faction: 'Thumb Capo IIII',
    portrait: '/outis/thumb-capo-meursault/idle.gif',
    fallback: '/outis/thumb-capo-meursault/idle.gif',
    heading: 'THE THUMB',
    categories: [
      {
        id: 'idle',
        label: 'Idle',
        actions: [
          { id: 'idle-animation', label: 'Idle Animation', src: '/outis/thumb-capo-meursault/idle.gif', type: 'image' },
          { id: 'idle-sprite', label: 'Idle Sprite', src: '/outis/thumb-capo-meursault/idle-sprite.png', type: 'image' },
          { id: 'hatless-idle', label: 'Hatless Idle Animation', src: '/outis/thumb-capo-meursault/hatless-idle.gif', type: 'image' },
          { id: 'hatless-idle-sprite', label: 'Hatless Idle Sprite', src: '/outis/thumb-capo-meursault/hatless-idle-sprite.png', type: 'image' },
        ],
      },
      {
        id: 'skills',
        label: 'Skills',
        actions: [
          { id: 'skill-1', label: 'Skill 1', number: '1', src: '/outis/thumb-capo-meursault/skill1a.mp4', fallbackSrc: '/outis/thumb-capo-meursault/skill1.gif', type: 'video' },
          { id: 'skill-2', label: 'Skill 2', number: '2', src: '/outis/thumb-capo-meursault/skill2a.mp4', fallbackSrc: '/outis/thumb-capo-meursault/skill2.gif', type: 'video' },
          { id: 'skill-3', label: 'Skill 3', number: '3', src: '/outis/thumb-capo-meursault/skill3-1a.mp4', fallbackSrc: '/outis/thumb-capo-meursault/skill3.gif', type: 'video' },
        ],
      },
      {
        id: 'savage-rounds',
        label: 'Savage Rounds',
        actions: [
          { id: 'reload', label: 'Reload', src: '/outis/thumb-capo-meursault/hatless-reload.gif', type: 'image' },
          { id: 'savage-skill-1', label: 'Skill 1', number: '1', src: '/outis/thumb-capo-meursault/skill1b.mp4', fallbackSrc: '/outis/thumb-capo-meursault/hatless-skill1.gif', type: 'video' },
          { id: 'savage-skill-2', label: 'Skill 2', number: '2', src: '/outis/thumb-capo-meursault/skill2b.mp4', fallbackSrc: '/outis/thumb-capo-meursault/hatless-skill2.gif', type: 'video' },
          { id: 'savage-skill-3', label: 'Skill 3', number: '3', src: '/outis/thumb-capo-meursault/skill3-2.mp4', fallbackSrc: '/outis/thumb-capo-meursault/hatless-skill3.gif', type: 'video' },
        ],
      },
      {
        id: 'overheat',
        label: 'Overheat / No Ammo',
        actions: [
          { id: 'overheat-skill-1', label: 'Skill 1', number: '1', src: '/outis/thumb-capo-meursault/skill1c.mp4', type: 'video' },
          { id: 'overheat-skill-2', label: 'Skill 2', number: '2', src: '/outis/thumb-capo-meursault/skill2c.mp4', type: 'video' },
          { id: 'overheat-skill-3', label: 'Skill 3', number: '3', src: '/outis/thumb-capo-meursault/skill3-1b.mp4', type: 'video' },
        ],
      },
      {
        id: 'acquisition',
        label: 'Acquisition',
        actions: [
          { id: 'acquisition', label: 'Acquisition Video', src: '/outis/thumb-capo-meursault/acquisition.mp4', type: 'video' },
          { id: 'identity-art', label: 'Identity Art', src: '/outis/thumb-capo-meursault/full.png', type: 'image' },
        ],
      },
      {
        id: 'uptie',
        label: 'Uptie III',
        actions: [{ id: 'uptie', label: 'Uptie III Animation', src: '/outis/thumb-capo-meursault/uptie.mp4', type: 'video' }],
      },
      {
        id: 'combat',
        label: 'Combat',
        actions: [
          { id: 'hurt', label: 'Hurt', src: '/outis/thumb-capo-meursault/hurt.png', type: 'image' },
          { id: 'evade', label: 'Evade', src: '/outis/thumb-capo-meursault/evade.png', type: 'image' },
          { id: 'guard', label: 'Guard', src: '/outis/thumb-capo-meursault/guard.png', type: 'image' },
          { id: 'moving', label: 'Moving', src: '/outis/thumb-capo-meursault/moving.png', type: 'image' },
          { id: 'hatless-hurt', label: 'Hurt (Hatless)', src: '/outis/thumb-capo-meursault/hatless-hurt.png', type: 'image' },
          { id: 'hatless-evade', label: 'Evade (Hatless)', src: '/outis/thumb-capo-meursault/hatless-evade.png', type: 'image' },
          { id: 'hatless-guard', label: 'Guard (Hatless)', src: '/outis/thumb-capo-meursault/hatless-guard.png', type: 'image' },
          { id: 'hatless-moving', label: 'Moving (Hatless)', src: '/outis/thumb-capo-meursault/hatless-moving.png', type: 'image' },
          { id: 'defense-regular', label: 'Counter (Regular)', src: '/outis/thumb-capo-meursault/defense-a.mp4', type: 'video' },
          { id: 'defense-savage', label: 'Counter (Savage Rounds)', src: '/outis/thumb-capo-meursault/defense-b.mp4', type: 'video' },
        ],
      },
    ],
  },
  {
    id: 'sinclair',
    name: 'Sinclair',
    title: 'Dawn Office',
    faction: 'Dawn Office',
    portrait: '/outis/sinclair/idle.gif',
    fallback: '/outis/sinclair/idle.gif',
    heading: 'DAWN OFFICE',
    categories: [
      {
        id: 'idle',
        label: 'Idle',
        actions: [
          { id: 'idle-normal', label: 'Idle Animation', src: '/outis/sinclair/idle.gif', type: 'image' },
          { id: 'idle-ego', label: 'E.G.O Idle Animation', src: '/outis/sinclair/ego-idle.gif', type: 'image' },
          { id: 'idle-sprite', label: 'Idle Sprite', src: '/outis/sinclair/idle-sprite.png', type: 'image' },
          { id: 'idle-ego-sprite', label: 'E.G.O Idle Sprite', src: '/outis/sinclair/ego-idle-sprite.png', type: 'image' },
          { id: 'idle-ego-sprite-2', label: 'E.G.O Idle Sprite 2', src: '/outis/sinclair/ego-idle-sprite-2.png', type: 'image' },
        ],
      },
      {
        id: 'skills',
        label: 'Skills',
        actions: [
          { id: 'skill-1', label: 'Fierce Charge', number: '1', src: '/outis/sinclair/skill1.mp4', type: 'video' },
          { id: 'skill-2', label: 'Sunset Blade', number: '2', src: '/outis/sinclair/skill2.mp4', type: 'video' },
          { id: 'skill-3', label: 'Stigmatize', number: '3', src: '/outis/sinclair/skill3.mp4', type: 'video' },
        ],
      },
      {
        id: 'ego-skills',
        label: 'E.G.O Skills',
        actions: [
          { id: 'skill-1-ego', label: 'Fierce Charge (E.G.O)', number: '1', src: '/outis/sinclair/skill1-ego.mp4', type: 'video' },
          { id: 'skill-2-ego', label: 'Sunset Blade (E.G.O)', number: '2', src: '/outis/sinclair/skill2-ego.mp4', type: 'video' },
          { id: 'skill-3-ego', label: 'Blazing Strike', number: '3', src: '/outis/sinclair/skill3-ego.mp4', type: 'video' },
          { id: 'skill-3-high-noon', label: 'Blazing Strike (High Noon)', number: '3', src: '/outis/sinclair/skill3-high-noon.mp4', type: 'video' },
          { id: 'skill-3-sunset', label: 'Blazing Strike (Sunset)', number: '3', src: '/outis/sinclair/skill3-blazing-sunset.mp4', type: 'video' },
          { id: 'skill-3-rekindled', label: 'Rekindled Strike', number: '3', src: '/outis/sinclair/skill3-rekindled.gif', type: 'image' },
        ],
      },
      {
        id: 'acquisition',
        label: 'Acquisition',
        actions: [
          { id: 'acquisition', label: 'Acquisition Video', src: '/outis/sinclair/acquisition.mp4', type: 'video' },
          { id: 'acquisition-still', label: 'Acquisition Still', src: '/outis/sinclair/acquisition-still.png', type: 'image' },
          { id: 'teaser', label: 'Teaser', src: '/outis/sinclair/teaser.png', type: 'image' },
        ],
      },
      {
        id: 'uptie',
        label: 'Uptie III',
        actions: [{ id: 'uptie', label: 'Uptie III', src: '/outis/sinclair/uptie.mp4', type: 'video' }],
      },
      {
        id: 'combat',
        label: 'Combat',
        actions: [
          { id: 'hurt', label: 'Hurt', src: '/outis/sinclair/hurt.png', type: 'image' },
          { id: 'evade', label: 'Evade', src: '/outis/sinclair/evade.png', type: 'image' },
          { id: 'guard', label: 'Guard', src: '/outis/sinclair/guard.png', type: 'image' },
          { id: 'moving', label: 'Moving', src: '/outis/sinclair/moving.png', type: 'image' },
          { id: 'ego-hurt', label: 'Hurt (E.G.O)', src: '/outis/sinclair/ego-hurt.png', type: 'image' },
          { id: 'ego-evade', label: 'Evade (E.G.O)', src: '/outis/sinclair/ego-evade.png', type: 'image' },
          { id: 'ego-guard', label: 'Guard (E.G.O)', src: '/outis/sinclair/ego-guard.png', type: 'image' },
          { id: 'ego-moving', label: 'Moving (E.G.O)', src: '/outis/sinclair/ego-moving.png', type: 'image' },
          { id: 'defense', label: 'Defense', src: '/outis/sinclair/defense-a.mp4', type: 'video' },
          { id: 'defense-ego', label: 'Defense (E.G.O)', src: '/outis/sinclair/defense-b.mp4', type: 'video' },
        ],
      },
    ],
  },
  {
    id: 'rodion',
    name: 'Rodion',
    title: 'The Thumb Nursefather',
    faction: 'The House of Spiders',
    portrait: '/outis/rodion/idle.gif',
    fallback: '/outis/rodion/idle.gif',
    heading: 'HOUSE OF SPIDERS',
    categories: [
      {
        id: 'idle',
        label: 'Idle',
        actions: [
          { id: 'idle-animation', label: 'Idle Animation', src: '/outis/rodion/idle.gif', type: 'image' },
          { id: 'idle-sprite', label: 'Idle Sprite', src: '/outis/rodion/idle-sprite.png', type: 'image' },
        ],
      },
      {
        id: 'skills',
        label: 'Skills',
        actions: [
          { id: 'skill-1', label: 'Colpi di Taglio', number: '1', src: '/outis/rodion/skill1.gif', type: 'image' },
          { id: 'skill-1-2', label: 'Sezionatura di Coniglio', number: '1-2', src: '/outis/rodion/skill1-2.mp4', type: 'video' },
          { id: 'skill-2', label: "I'll Gladly Blast a Hole Through Ya", number: '2', src: '/outis/rodion/skill2.gif', type: 'image' },
          { id: 'skill-2-2', label: 'Sezionatura di Cervo', number: '2-2', src: '/outis/rodion/skill2-2.mp4', type: 'video' },
          { id: 'skill-3', label: 'Sezionatura di Elefante', number: '3', src: '/outis/rodion/skill3.mp4', type: 'video' },
          { id: 'disposal', label: 'Disposal', number: '3-2', src: '/outis/rodion/skill3.gif', type: 'image' },
          { id: 'disposal-reload', label: 'Disposal (Reload)', number: '3-2', src: '/outis/rodion/disposal-reload.mp4', type: 'video' },
        ],
      },
      {
        id: 'acquisition',
        label: 'Acquisition',
        actions: [
          { id: 'acquisition', label: 'Acquisition Video', src: '/outis/rodion/acquisition.mp4', type: 'video' },
          { id: 'full-art', label: 'Identity Art', src: '/outis/rodion/full.png', type: 'image' },
        ],
      },
      {
        id: 'uptie',
        label: 'Uptie III',
        actions: [
          { id: 'uptie', label: 'Uptie III Animation', src: '/outis/rodion/uptie.mp4', type: 'video' },
          { id: 'full-art-uptied', label: 'Uptied Identity Art', src: '/outis/rodion/full-uptied.png', type: 'image' },
        ],
      },
      {
        id: 'combat',
        label: 'Combat',
        actions: [
          { id: 'hurt', label: 'Hurt', src: '/outis/rodion/hurt.png', type: 'image' },
          { id: 'evade', label: 'Evade', src: '/outis/rodion/evade.png', type: 'image' },
          { id: 'guard', label: 'Guard', src: '/outis/rodion/guard.png', type: 'image' },
          { id: 'moving', label: 'Moving', src: '/outis/rodion/moving.png', type: 'image' },
          { id: 'defense-1', label: 'Defense', src: '/outis/rodion/defense1.mp4', type: 'video' },
          { id: 'defense-1-reload', label: 'Defense (Reload)', src: '/outis/rodion/defense1-reload.mp4', type: 'video' },
          { id: 'defense-2', label: 'Defense 2', src: '/outis/rodion/defense2.mp4', type: 'video' },
        ],
      },
    ],
  },
];

const sinners = [
  {
    id: 'yi-sang',
    name: 'Yi Sang',
    portrait: '/ego/yi-sang/sinner.png',
    ego: {
      name: 'Sunshower',
      art: '/ego/yi-sang/ego.png',
      risk: 'WAW',
      affinity: 'Sloth',
      wikiPage: 'Sunshower Yi Sang',
      awakening: '/ego/yi-sang/awakening.mp4',
      corrosion: '/ego/yi-sang/corrosion.mp4',
      acquisition: '/ego/yi-sang/acquisition.mp4',
      idleSprite: '/ego/yi-sang/idle-sprite.png',
      corrosionIdle: '/ego/yi-sang/corrosion-idle.gif',
      corrosionSprite: '/ego/yi-sang/corrosion-idle-sprite.png',
      sprites: [
        { label: 'Corrosion · Clashing', src: '/ego/yi-sang/corrosion-clashing-sprite.png' },
        { label: 'Corrosion · Hurt', src: '/ego/yi-sang/corrosion-hurt-sprite.png' },
        { label: 'Corrosion · Moving', src: '/ego/yi-sang/corrosion-moving-sprite.png' },
      ],
    },
  },
  {
    id: 'faust',
    name: 'Faust',
    portrait: '/ego/faust/sinner.png',
    ego: {
      id: 'fluid-sac',
      name: 'Fluid Sac',
      art: '/ego/faust/ego.png',
      risk: 'HE',
      affinity: 'Gloom',
      wikiPage: 'Fluid Sac Faust',
      wikiAnimationFiles: [
        { label: 'Обычная атака', file: 'Fluid Sac Faust_Skill_Awakening.mp4' },
        { label: 'Коррозия', file: 'Fluid Sac Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
      ],
      wikiAcquisitionFile: 'Fluid Sac Faust Acquisition Video.mp4',
      corrosionArt: '/ego/faust/ego-art/fluid-sac-corrosion.png',
      awakening: '/ego/faust/awakening.mp4',
      corrosion: '/ego/faust/corrosion.mp4',
      acquisition: '/ego/faust/acquisition.mp4',
      idleSprite: '/ego/faust/idle-sprite.png',
      corrosionIdle: '/ego/faust/corrosion-idle.gif',
      corrosionSprite: '/ego/faust/corrosion-idle-sprite.png',
      sprites: [
        { label: 'Corrosion · Attack 1', src: '/ego/faust/corrosion-attack-1-sprite.png' },
        { label: 'Corrosion · Attack 2', src: '/ego/faust/corrosion-attack-2-sprite.png' },
        { label: 'Corrosion · Moving', src: '/ego/faust/corrosion-moving-sprite.png' },
      ],
    },
    egoOptions: [
      {
        id: 'representation-emitter',
        name: 'Representation Emitter',
        art: '/ego/faust/ego-art/representation-emitter-awakening.png',
        risk: 'ZAYIN',
        affinity: 'Pride',
        wikiPage: 'Representation Emitter Faust',
        wikiAnimationFiles: [
          { label: 'Базовая атака', file: 'Representation Emitter Faust_Skill.mp4' },
        ],
      },
      {
        id: '9-2',
        name: '9:2',
        art: '/ego/faust/ego-art/9-2-awakening.png',
        corrosionArt: '/ego/faust/ego-art/9-2-corrosion.png',
        risk: 'TETH',
        affinity: 'Lust',
        wikiPage: '9:2 Faust',
        wikiAnimationFiles: [
          { label: 'Обычная атака', file: '9-2 Faust_Skill_Awakening.mp4' },
          { label: 'Коррозия', file: '9-2 Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
        ],
        wikiAcquisitionFile: '9-2 Faust Acquisition Video.mp4',
      },
      {
        id: 'hex-nail',
        name: 'Hex Nail',
        art: '/ego/faust/ego-art/hex-nail-awakening.png',
        corrosionArt: '/ego/faust/ego-art/hex-nail-corrosion.png',
        risk: 'TETH',
        affinity: 'Envy',
        wikiPage: 'Hex Nail Faust',
        wikiAnimationFiles: [
          { label: 'Обычная атака', file: 'Hex Nail Faust_Skill_Awakening.mp4' },
          { label: 'Коррозия', file: 'Hex Nail Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
        ],
        wikiAcquisitionFile: 'Hex Nail Faust Acquisition Video.mp4',
      },
      {
        id: 'lasso',
        name: 'Lasso',
        art: '/ego/faust/ego-art/lasso-awakening.png',
        corrosionArt: '/ego/faust/ego-art/lasso-corrosion.png',
        risk: 'TETH',
        affinity: 'Gluttony',
        wikiPage: 'Lasso Faust',
        wikiAnimationFiles: [
          { label: 'Обычная атака', file: 'Lasso Faust_Skill_Awakening.mp4' },
          { label: 'Коррозия', file: 'Lasso Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
        ],
        wikiAcquisitionFile: 'Lasso Faust Acquisition Video.mp4',
      },
      {
        id: 'ardor-blossom-star',
        name: 'Ardor Blossom Star',
        art: '/ego/faust/ego-art/ardor-blossom-star-awakening.png',
        corrosionArt: '/ego/faust/ego-art/ardor-blossom-star-corrosion.png',
        risk: 'HE',
        affinity: 'Wrath',
        wikiPage: 'Ardor Blossom Star Faust',
        wikiAnimationFiles: [
          { label: 'Обычная атака', file: 'Ardor Blossom Star Faust_Skill_Awakening.mp4' },
          { label: 'Коррозия', file: 'Ardor Blossom Star Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
        ],
        wikiAcquisitionFile: 'Ardor Blossom Star Faust Acquisition Video.mp4',
      },
      {
        id: 'command-meltdown',
        name: 'Command: Meltdown',
        art: '/ego/faust/ego-art/command-meltdown-awakening.png',
        corrosionArt: '/ego/faust/ego-art/command-meltdown-corrosion.png',
        risk: 'HE',
        affinity: 'Gluttony',
        wikiPage: 'Command : Meltdown Faust',
        wikiAnimationFiles: [
          { label: 'Обычная атака', file: 'Command_Meltdown_Faust_Skill_Awakening.mp4' },
          { label: 'Коррозия', file: 'Command_Meltdown_Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
        ],
        wikiAcquisitionFile: 'Command - Meltdown Faust Acquisition Video.mp4',
      },
      {
        id: 'telepole',
        name: 'Telepole',
        art: '/ego/faust/ego-art/telepole-awakening.png',
        corrosionArt: '/ego/faust/ego-art/telepole-corrosion.png',
        risk: 'HE',
        affinity: 'Envy',
        wikiPage: 'Telepole Faust',
        wikiAnimationFiles: [
          { label: 'Обычная атака', file: 'Telepole Faust_Skill_Awakening.mp4' },
          { label: 'Коррозия', file: 'Telepole Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
        ],
        wikiAcquisitionFile: 'Telepole Faust Acquisition Video.mp4',
      },
      {
        id: 'thoracalgia',
        name: 'Thoracalgia',
        art: '/ego/faust/ego-art/thoracalgia-awakening.png',
        corrosionArt: '/ego/faust/ego-art/thoracalgia-corrosion.png',
        risk: 'HE',
        affinity: 'Pride',
        wikiPage: 'Thoracalgia Faust',
        wikiAnimationFiles: [
          { label: 'Обычная атака', file: 'Thoracalgia Faust_Skill_Awakening.mp4' },
          { label: 'Коррозия', file: 'Thoracalgia Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
        ],
        wikiAcquisitionFile: 'Thoracalgia Faust Acquisition Video.mp4',
      },
      {
        id: 'everlasting',
        name: 'Everlasting',
        art: '/ego/faust/ego-art/everlasting-awakening.png',
        corrosionArt: '/ego/faust/ego-art/everlasting-corrosion.png',
        risk: 'WAW',
        affinity: 'Sloth',
        wikiPage: 'Everlasting Faust',
        wikiAnimationFiles: [
          { label: 'Обычная атака', file: 'Everlasting Faust_Skill_Awakening.mp4' },
          { label: 'Коррозия', file: 'Everlasting Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
        ],
        wikiAcquisitionFile: 'Everlasting Faust Acquisition Video.mp4',
      },
      {
        id: 'hollow',
        name: 'Hollow',
        art: '/ego/faust/ego-art/hollow-awakening.png',
        corrosionArt: '/ego/faust/ego-art/hollow-corrosion.png',
        risk: 'WAW',
        affinity: 'Pride',
        wikiPage: 'Hollow Faust',
        wikiAnimationFiles: [
          { label: 'Обычная атака · Le Trou', file: 'Hollow Faust_Skill_Awakening 1.mp4' },
          { label: 'Обычная атака · Boucher un trou', file: 'Hollow Faust_Skill_Awakening 2.mp4' },
          { label: 'Коррозия', file: 'Hollow Faust_Skill_Corrosion.mp4', variant: 'corrosion' },
        ],
        wikiAcquisitionFile: 'Hollow Faust Acquisition Video.mp4',
      },
    ],
  },
  {
    id: 'don-quixote',
    name: 'Don Quixote',
    portrait: '/ego/don-quixote/sinner.png',
    ego: {
      name: 'Telepole',
      art: '/ego/don-quixote/ego.png',
      risk: 'HE',
      affinity: 'Envy',
      wikiPage: 'Telepole Don Quixote',
      awakening: '/ego/don-quixote/awakening.mp4',
      corrosion: '/ego/don-quixote/corrosion.mp4',
      acquisition: '/ego/don-quixote/acquisition.mp4',
      idleSprite: '/ego/don-quixote/idle-sprite.png',
      corrosionIdle: '/ego/don-quixote/corrosion-idle.gif',
      corrosionSprite: '/ego/don-quixote/corrosion-idle-sprite.png',
      sprites: [],
    },
  },
  {
    id: 'ryoshu',
    name: 'Ryōshū',
    portrait: '/ego/ryoshu/sinner.png',
    ego: {
      name: '4th Match Flame',
      art: '/ego/ryoshu/ego.png',
      risk: 'HE',
      affinity: 'Wrath',
      wikiPage: '4th Match Flame Ryōshū',
      awakening: '/ego/ryoshu/awakening.mp4',
      corrosion: '/ego/ryoshu/corrosion.mp4',
      acquisition: '/ego/ryoshu/acquisition.mp4',
      idleSprite: '/ego/ryoshu/idle-sprite.png',
      corrosionIdle: '/ego/ryoshu/corrosion-idle.gif',
      corrosionSprite: '/ego/ryoshu/corrosion-idle-sprite.png',
      sprites: [
        { label: 'Corrosion · Moving', src: '/ego/ryoshu/corrosion-moving-sprite.png' },
      ],
    },
  },
  {
    id: 'meursault',
    name: 'Meursault',
    portrait: '/ego/meursault/sinner.png',
    ego: {
      name: 'Regret',
      art: '/ego/meursault/ego.png',
      risk: 'TETH',
      affinity: 'Wrath',
      wikiPage: 'Regret Meursault',
      awakening: '/ego/meursault/awakening.mp4',
      corrosion: '/ego/meursault/corrosion.mp4',
      acquisition: '/ego/meursault/acquisition.mp4',
      idleSprite: '/ego/meursault/idle-sprite.png',
      corrosionIdle: '/ego/meursault/corrosion-idle.gif',
      corrosionSprite: '/ego/meursault/corrosion-idle-sprite.png',
      sprites: [
        { label: 'Corrosion · Hurt', src: '/ego/meursault/corrosion-hurt-sprite.png' },
        { label: 'Corrosion · Moving', src: '/ego/meursault/corrosion-moving-sprite.png' },
      ],
    },
  },
  {
    id: 'hong-lu',
    name: 'Hong Lu',
    portrait: '/ego/hong-lu/sinner.png',
    ego: {
      name: 'Cavernous Wailing',
      art: '/ego/hong-lu/ego.png',
      risk: 'TETH',
      affinity: 'Sloth',
      wikiPage: 'Cavernous Wailing Hong Lu',
      awakening: '/ego/hong-lu/awakening.mp4',
      corrosion: '/ego/hong-lu/corrosion.mp4',
      acquisition: '/ego/hong-lu/acquisition.mp4',
      idleSprite: '/ego/hong-lu/idle-sprite.png',
      corrosionIdle: '/ego/hong-lu/corrosion-idle.gif',
      corrosionSprite: '/ego/hong-lu/corrosion-idle-sprite.png',
      sprites: [
        { label: 'Corrosion · Clashing', src: '/ego/hong-lu/corrosion-clashing-sprite.png' },
        { label: 'Corrosion · Damaged', src: '/ego/hong-lu/corrosion-damaged-sprite.png' },
        { label: 'Corrosion · Moving', src: '/ego/hong-lu/corrosion-moving-sprite.png' },
      ],
    },
  },
  {
    id: 'heathcliff',
    name: 'Heathcliff',
    portrait: '/ego/heathcliff/sinner.png',
    ego: {
      name: 'Telepole',
      art: '/ego/heathcliff/ego.png',
      risk: 'HE',
      affinity: 'Envy',
      wikiPage: 'Telepole Heathcliff',
      awakening: '/ego/heathcliff/awakening.mp4',
      corrosion: '/ego/heathcliff/corrosion.mp4',
      acquisition: '/ego/heathcliff/acquisition.mp4',
      idleSprite: '/ego/heathcliff/idle-sprite.png',
      corrosionIdle: '/ego/heathcliff/corrosion-idle.gif',
      corrosionSprite: '/ego/heathcliff/corrosion-idle-sprite.png',
      sprites: [
        { label: 'Corrosion · Moving', src: '/ego/heathcliff/corrosion-moving-sprite.png' },
      ],
    },
  },
  {
    id: 'ishmael',
    name: 'Ishmael',
    portrait: '/ego/ishmael/sinner.png',
    ego: {
      name: 'Ardor Blossom Star',
      art: '/ego/ishmael/ego.png',
      risk: 'HE',
      affinity: 'Wrath',
      wikiPage: 'Ardor Blossom Star Ishmael',
      awakening: '/ego/ishmael/awakening.mp4',
      corrosion: '/ego/ishmael/corrosion.mp4',
      acquisition: '/ego/ishmael/acquisition.mp4',
      idleSprite: '/ego/ishmael/idle-sprite.png',
      corrosionIdle: '/ego/ishmael/corrosion-idle.gif',
      corrosionSprite: '/ego/ishmael/corrosion-idle-sprite.png',
      sprites: [
        { label: 'Corrosion · Clashing', src: '/ego/ishmael/corrosion-clashing-sprite.png' },
        { label: 'Corrosion · Moving', src: '/ego/ishmael/corrosion-moving-sprite.png' },
      ],
    },
  },
  {
    id: 'rodion',
    name: 'Rodion',
    portrait: '/ego/rodion/sinner.png',
    ego: {
      name: 'Rime Shank',
      art: '/ego/rodion/ego.png',
      risk: 'TETH',
      affinity: 'Gloom',
      wikiPage: 'Rime Shank Rodion',
      awakening: '/ego/rodion/awakening.mp4',
      corrosion: '/ego/rodion/corrosion.mp4',
      acquisition: '/ego/rodion/acquisition.mp4',
      idleSprite: '/ego/rodion/idle-sprite.png',
      corrosionIdle: '/ego/rodion/corrosion-idle.gif',
      corrosionSprite: '/ego/rodion/corrosion-idle-sprite.png',
      sprites: [],
    },
  },
  {
    id: 'sinclair',
    name: 'Sinclair',
    portrait: '/ego/sinclair/sinner.png',
    ego: {
      name: 'Impending Day',
      art: '/ego/sinclair/ego.png',
      risk: 'TETH',
      affinity: 'Wrath',
      wikiPage: 'Impending Day Sinclair',
      awakening: '/ego/sinclair/awakening.mp4',
      corrosion: '/ego/sinclair/corrosion.mp4',
      acquisition: '/ego/sinclair/acquisition.mp4',
      idleSprite: '/ego/sinclair/idle-sprite.png',
      corrosionIdle: '/ego/sinclair/corrosion-idle.gif',
      corrosionSprite: '/ego/sinclair/corrosion-idle-sprite.png',
      sprites: [],
    },
  },
  {
    id: 'outis',
    name: 'Outis',
    portrait: '/ego/outis/sinner.png',
    ego: {
      name: 'Ebony Stem',
      art: '/ego/outis/ego.png',
      risk: 'HE',
      affinity: 'Gluttony',
      wikiPage: 'Ebony Stem Outis',
      awakening: '/ego/outis/awakening.mp4',
      corrosion: '/ego/outis/corrosion.mp4',
      acquisition: '/ego/outis/acquisition.mp4',
      idleSprite: '/ego/outis/idle-sprite.png',
      corrosionIdle: '/ego/outis/corrosion-idle.gif',
      corrosionSprite: '/ego/outis/corrosion-idle-sprite.png',
      sprites: [
        { label: 'Corrosion · Clashing', src: '/ego/outis/corrosion-clashing-sprite.png' },
        { label: 'Corrosion · Moving', src: '/ego/outis/corrosion-moving-sprite.png' },
      ],
    },
  },
  {
    id: 'gregor',
    name: 'Gregor',
    portrait: '/ego/gregor/sinner.png',
    ego: {
      name: 'Legerdemain',
      art: '/ego/gregor/ego.png',
      risk: 'ZAYIN',
      affinity: 'Gluttony',
      wikiPage: 'Legerdemain Gregor',
      awakening: '/ego/gregor/awakening.mp4',
      corrosion: '/ego/gregor/corrosion.mp4',
      acquisition: '/ego/gregor/acquisition.mp4',
      idleSprite: '/ego/gregor/idle-sprite.png',
      corrosionIdle: '/ego/gregor/corrosion-idle.gif',
      corrosionSprite: '/ego/gregor/corrosion-idle-sprite.png',
      sprites: [],
    },
  },
];

const bundledEgoAssets = import.meta.glob('./assets/ego/**/*', {
  eager: true,
  import: 'default',
  query: '?url',
});
const bundledEgoSinners = new Set(['sinclair', 'outis', 'gregor']);
const egoRiskOrder = ['ZAYIN', 'TETH', 'HE', 'WAW', 'ALEPH'];

const egoAssetUrl = (sinnerId, src) => {
  if (!bundledEgoSinners.has(sinnerId)) return src;
  const assetPath = `./assets${src.split('?')[0]}`;
  const bundledUrl = bundledEgoAssets[assetPath];
  if (!bundledUrl) throw new Error(`Missing bundled E.G.O asset: ${assetPath}`);
  return bundledUrl;
};

const wikiVideoUrl = (filename) => (
  `https://limbuscompany.wiki.gg/images/${encodeURIComponent(filename.replace(/ /g, '_'))}`
);

function App() {
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const [sectionId, setSectionId] = useState('identity');
  const [egoSinnerId, setEgoSinnerId] = useState(sinners[0].id);
  const [faustEgoRisk, setFaustEgoRisk] = useState('HE');
  const [selectedFaustEgoId, setSelectedFaustEgoId] = useState('fluid-sac');
  const [egoMediaType, setEgoMediaType] = useState('awakening');
  const [egoVideoPlaying, setEgoVideoPlaying] = useState(false);
  const [egoPlaybackFailed, setEgoPlaybackFailed] = useState(false);
  const [egoMediaErrorCode, setEgoMediaErrorCode] = useState(null);
  const [characterId, setCharacterId] = useState('outis');
  const [categoryId, setCategoryId] = useState('idle');
  const [actionId, setActionId] = useState('idle-normal');
  const [motionKey, setMotionKey] = useState(0);
  const [failedMediaSrc, setFailedMediaSrc] = useState(null);
  const egoVideoRef = useRef(null);

  const character = characters.find((item) => item.id === characterId);
  const category = character.categories.find((item) => item.id === categoryId);
  const action = category.actions.find((item) => item.id === actionId) || category.actions[0];
  const mediaFailed = failedMediaSrc === action.src;
  const egoSinner = sinners.find((item) => item.id === egoSinnerId);
  const egoOptions = egoSinner.egoOptions ? [egoSinner.ego, ...egoSinner.egoOptions] : [egoSinner.ego];
  const selectedEgo = egoOptions.find((item) => (item.id || item.name) === selectedFaustEgoId) || egoOptions[0];
  const faustEgoRiskOptions = egoRiskOrder.filter((risk) => egoOptions.some((ego) => ego.risk === risk));
  const visibleFaustEgos = egoOptions.filter((ego) => ego.risk === faustEgoRisk);
  const wikiHostedMediaOptions = !selectedEgo.awakening && selectedEgo.wikiAnimationFiles
    ? [
      ...selectedEgo.wikiAnimationFiles.map((animation, index) => ({
        id: `wiki-animation-${index}`,
        label: animation.label,
        type: 'video',
        src: wikiVideoUrl(animation.file),
        variant: animation.variant,
      })),
      ...(selectedEgo.wikiAcquisitionFile ? [{
        id: 'acquisition',
        label: 'Получение',
        type: 'video',
        src: wikiVideoUrl(selectedEgo.wikiAcquisitionFile),
      }] : []),
    ]
    : null;
  const egoMediaOptions = wikiHostedMediaOptions || (selectedEgo.awakening ? [
    { id: 'awakening', label: 'Обычная атака', type: 'video' },
    { id: 'corrosion', label: 'Коррозия', type: 'video', variant: 'corrosion' },
    { id: 'acquisition', label: 'Получение', type: 'video' },
    { id: 'corrosionIdle', label: 'Idle коррозии', type: 'image', variant: 'corrosion' },
  ] : []);
  const egoMedia = egoMediaOptions.find((option) => option.id === egoMediaType) || egoMediaOptions[0] || null;
  const activeEgoMediaType = egoMedia?.id;
  const egoMediaSrc = egoMedia?.src || (activeEgoMediaType && selectedEgo[activeEgoMediaType]
    ? egoAssetUrl(egoSinnerId, selectedEgo[activeEgoMediaType])
    : null);
  const egoMediaFailed = Boolean(egoMediaSrc && failedMediaSrc === egoMediaSrc);

  const selectEgoSinner = (nextSinner) => {
    setEgoSinnerId(nextSinner.id);
    setFaustEgoRisk(nextSinner.id === 'faust' ? 'HE' : nextSinner.ego.risk);
    setSelectedFaustEgoId('fluid-sac');
    setEgoMediaType('awakening');
    setEgoVideoPlaying(false);
    setEgoPlaybackFailed(false);
    setEgoMediaErrorCode(null);
    setMotionKey((key) => key + 1);
    setFailedMediaSrc(null);
  };

  const selectEgoMedia = (nextMediaType) => {
    setEgoMediaType(nextMediaType);
    setEgoVideoPlaying(false);
    setEgoPlaybackFailed(false);
    setEgoMediaErrorCode(null);
    setMotionKey((key) => key + 1);
    setFailedMediaSrc(null);
  };

  const selectFaustEgo = (nextEgo) => {
    setSelectedFaustEgoId(nextEgo.id);
    setFaustEgoRisk(nextEgo.risk);
    selectEgoMedia(nextEgo.awakening ? 'awakening' : 'wiki-animation-0');
  };

  const selectFaustEgoRisk = (risk) => {
    const firstEgoInRisk = egoOptions.find((ego) => ego.risk === risk);
    if (firstEgoInRisk) selectFaustEgo(firstEgoInRisk);
  };

  const toggleEgoPlayback = () => {
    const video = egoVideoRef.current;
    if (!video) return;

    if (video.paused) {
      setEgoPlaybackFailed(false);
      video.play().catch(() => setEgoPlaybackFailed(true));
    } else {
      video.pause();
    }
  };

  const replayEgoVideo = () => {
    const video = egoVideoRef.current;
    if (!video) return;

    video.currentTime = 0;
    setEgoPlaybackFailed(false);
    video.play().catch(() => setEgoPlaybackFailed(true));
  };

  const handleEgoMediaError = (event) => {
    setEgoMediaErrorCode(event.currentTarget.error?.code ?? null);
    setFailedMediaSrc(egoMediaSrc);
  };

  const retryEgoMedia = () => {
    setEgoMediaErrorCode(null);
    setFailedMediaSrc(null);
    setEgoPlaybackFailed(false);
    setMotionKey((key) => key + 1);
  };

  const selectCharacter = (nextCharacter) => {
    setCharacterId(nextCharacter.id);
    setCategoryId(nextCharacter.categories[0].id);
    setActionId(nextCharacter.categories[0].actions[0].id);
    setMotionKey((key) => key + 1);
    setFailedMediaSrc(null);
  };

  const selectCategory = (nextCategory) => {
    setCategoryId(nextCategory.id);
    setActionId(nextCategory.actions[0].id);
    setMotionKey((key) => key + 1);
    setFailedMediaSrc(null);
  };

  const playAction = (nextAction) => {
    setActionId(nextAction.id);
    setMotionKey((key) => key + 1);
    setFailedMediaSrc(null);
  };

  return (
    <div className="limbus-page">
      <nav className="section-tabs" role="tablist" aria-label="Content section">
        <button
          id="identity-tab"
          type="button"
          role="tab"
          aria-selected={sectionId === 'identity'}
          aria-controls="identity-panel"
          className={sectionId === 'identity' ? 'active' : ''}
          onClick={() => setSectionId('identity')}
        >
          IDENTITY
        </button>
        <button
          id="ego-tab"
          type="button"
          role="tab"
          aria-selected={sectionId === 'ego'}
          aria-controls="ego-panel"
          className={sectionId === 'ego' ? 'active' : ''}
          onClick={() => setSectionId('ego')}
        >
          EGO
        </button>
      </nav>

      {sectionId === 'identity' ? (
        <div id="identity-panel" role="tabpanel" aria-labelledby="identity-tab" className="identity-panel">
          <nav className="character-select" aria-label="Identity selection">
            {characters.map((item) => (
          <button
            type="button"
            key={item.id}
            className={`character-card ${characterId === item.id ? 'active' : ''}`}
            onClick={() => selectCharacter(item)}
            aria-label={`${item.name}, ${item.faction}`}
          >
            <img
              src={item.portrait}
              alt=""
              draggable="false"
              onError={(event) => {
                event.currentTarget.src = item.fallback || '/outis/idle.gif';
              }}
            />
            <span className="character-info">
              <strong>{item.name}</strong>
              <small>{item.faction}</small>
            </span>
          </button>
            ))}
          </nav>

          <main className="showcase">
        <div className="title-block">
          <p className="eyebrow">Identity Showcase</p>
          <h1>{character.heading} <span>{character.name}</span></h1>
        </div>

        <section className="stage" aria-label={`${character.name} animation preview`}>
          <div className="moon" />
          <div className="stage-line" />
          <div className="speed-lines" />

          <div
            key={motionKey}
            className={`character action-${action.id}`}
            aria-label={`${character.name} ${action.label} animation`}
          >
            {mediaFailed ? (
              action.fallbackSrc ? (
                <img
                  src={action.fallbackSrc}
                  alt=""
                  draggable="false"
                  onError={() => setFailedMediaSrc(action.src)}
                />
              ) : (
                <div className="media-error" role="alert">Animation failed to load</div>
              )
            ) : action.type === 'video' ? (
              <video
                key={motionKey}
                src={action.src}
                autoPlay
                loop
                muted
                preload="auto"
                playsInline
                onError={() => setFailedMediaSrc(action.src)}
              />
            ) : (
              <img
                src={action.src}
                alt=""
                draggable="false"
                onError={() => setFailedMediaSrc(action.src)}
              />
            )}
          </div>

          <div className="floor-shadow" />
        </section>

        <nav className="category-menu" aria-label="Animation categories">
          {character.categories.map((item) => (
            <button
              type="button"
              key={item.id}
              className={categoryId === item.id ? 'active' : ''}
              onClick={() => selectCategory(item)}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {category.actions.length > 1 && (
          <nav className="action-menu" aria-label="Character actions">
            {category.actions.map((item) => (
              <button
                type="button"
                key={item.id}
                className={action.id === item.id ? 'active' : ''}
                onClick={() => playAction(item)}
              >
                {item.number && <strong>{item.number}</strong>}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        )}
          </main>
        </div>
      ) : (
        <main id="ego-panel" role="tabpanel" aria-labelledby="ego-tab" className="ego-library">
          <header className="ego-library-heading">
            <p className="eyebrow">E.G.O Showcase</p>
            <h1>{selectedEgo.name}</h1>
            <p className="ego-sinner-caption">{egoSinner.name} · E.G.O</p>
          </header>
          <nav className="ego-sinner-select" aria-label="Select a Sinner">
            {sinners.map((sinner) => (
              <button
                type="button"
                key={sinner.id}
                className={`ego-sinner-button ${egoSinnerId === sinner.id ? 'active' : ''}`}
                aria-label={sinner.name}
                title={sinner.name}
                aria-pressed={egoSinnerId === sinner.id}
                onClick={() => selectEgoSinner(sinner)}
              >
                <img src={egoAssetUrl(sinner.id, sinner.portrait)} alt="" draggable="false" />
                <span className="ego-sinner-name">{sinner.name}</span>
              </button>
            ))}
          </nav>
          {egoSinner.egoOptions && (
            <>
              <nav className="ego-risk-tabs" role="tablist" aria-label="Faust E.G.O danger levels">
                {faustEgoRiskOptions.map((risk) => (
                  <button
                    type="button"
                    role="tab"
                    key={risk}
                    className={`risk-${risk.toLowerCase()} ${faustEgoRisk === risk ? 'active' : ''}`}
                    aria-selected={faustEgoRisk === risk}
                    onClick={() => selectFaustEgoRisk(risk)}
                  >
                    {risk}
                    <span>{egoOptions.filter((ego) => ego.risk === risk).length}</span>
                  </button>
                ))}
              </nav>
              <nav className="ego-option-select" aria-label="Faust E.G.O selection">
                {visibleFaustEgos.map((ego) => (
                  <button
                    type="button"
                    key={ego.id}
                    className={selectedEgo.id === ego.id ? 'active' : ''}
                    aria-pressed={selectedEgo.id === ego.id}
                    onClick={() => selectFaustEgo(ego)}
                  >
                    {ego.name}
                  </button>
                ))}
              </nav>
            </>
          )}
          <section className="ego-showcase" aria-label={`${egoSinner.name} ${selectedEgo.name} preview`}>
            <article className="ego-card">
              <div className={`ego-card-art risk-${selectedEgo.risk.toLowerCase()}`}>
                {selectedEgo.art ? (
                  <img src={egoAssetUrl(egoSinnerId, selectedEgo.art)} alt={`${selectedEgo.name} E.G.O artwork`} draggable="false" />
                ) : (
                  <span className="ego-card-placeholder">{selectedEgo.name}</span>
                )}
                <span>{selectedEgo.risk}</span>
              </div>
              <div className="ego-card-details">
                <p className="ego-card-kicker">{egoSinner.name} · E.G.O</p>
                <h2>{selectedEgo.name}</h2>
                <dl>
                  <div>
                    <dt>Уровень опасности</dt>
                    <dd>{selectedEgo.risk}</dd>
                  </div>
                  <div>
                    <dt>Аффинити</dt>
                    <dd>{selectedEgo.affinity}</dd>
                  </div>
                </dl>
                <a
                  className="ego-wiki-link"
                  href={`https://limbuscompany.wiki.gg/wiki/${encodeURIComponent(selectedEgo.wikiPage)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Страница на Limbus Wiki
                </a>
                {selectedEgo.wikiAnimationFiles && (
                  <section className="ego-wiki-animation-links" aria-label="Видео E.G.O на Limbus Wiki">
                    <h3>Видео E.G.O на Limbus Wiki</h3>
                    <div>
                      {[...selectedEgo.wikiAnimationFiles, ...(selectedEgo.wikiAcquisitionFile
                        ? [{ label: 'Получение', file: selectedEgo.wikiAcquisitionFile }]
                        : [])].map((animation) => (
                        <a
                          key={animation.file}
                          href={`https://limbuscompany.wiki.gg/wiki/File:${encodeURIComponent(animation.file)}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {animation.label}
                        </a>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </article>
            {egoMedia ? (
              <>
                <nav className="ego-attack-menu" aria-label="E.G.O animations">
                  {egoMediaOptions.map((option) => (
                    <button
                      type="button"
                      key={option.id}
                      className={activeEgoMediaType === option.id ? 'active' : ''}
                      aria-pressed={activeEgoMediaType === option.id}
                      onClick={() => selectEgoMedia(option.id)}
                    >
                      {option.label}
                    </button>
                  ))}
                </nav>
                <div className={`ego-stage ${egoMedia.variant === 'corrosion' || activeEgoMediaType === 'corrosion' || activeEgoMediaType === 'corrosionIdle' ? 'corrosion' : ''}`} key={motionKey}>
                  {egoMediaFailed ? (
                    <div className="media-error ego-media-error" role="alert">
                      <p>Не удалось загрузить «{egoMedia.label}»{egoMediaErrorCode ? ` (ошибка ${egoMediaErrorCode})` : ''}.</p>
                      <p className="ego-media-error-src">{egoMediaSrc}</p>
                      <button type="button" onClick={retryEgoMedia}>Повторить загрузку</button>
                    </div>
                  ) : egoMedia.type === 'image' ? (
                    <img
                      className="ego-stage-image"
                      src={egoMediaSrc}
                      alt={`${egoSinner.name} ${selectedEgo.name} corrosion idle animation`}
                      onError={() => setFailedMediaSrc(egoMediaSrc)}
                    />
                  ) : (
                    <video
                      ref={egoVideoRef}
                      src={egoMediaSrc}
                      poster={egoAssetUrl(egoSinnerId, selectedEgo.art)}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      aria-label={`${egoSinner.name} ${selectedEgo.name} ${egoMedia.label} animation`}
                      onPlay={() => setEgoVideoPlaying(true)}
                      onPause={() => setEgoVideoPlaying(false)}
                      onError={handleEgoMediaError}
                    />
                  )}
                  {egoMedia.type === 'video' && !egoMediaFailed && (
                    <div className="ego-video-controls">
                      <button type="button" onClick={toggleEgoPlayback} aria-label={egoVideoPlaying ? 'Пауза анимации' : 'Запустить анимацию'}>
                        {egoVideoPlaying ? 'Пауза' : '▶ Запустить анимацию'}
                      </button>
                      <button type="button" onClick={replayEgoVideo} aria-label="Повторить анимацию">↻ Повтор</button>
                      {egoPlaybackFailed && <span role="alert">Нажми «Запустить анимацию», чтобы начать воспроизведение.</span>}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className={`ego-illustration-preview risk-${selectedEgo.risk.toLowerCase()}`}>
                <p className="ego-illustration-note">
                  Иллюстрации атаки с Limbus Wiki
                  {!selectedEgo.corrosionArt && ' · Коррозионная форма для этого E.G.O отсутствует'}
                </p>
                <div className="ego-illustration-grid">
                  <figure>
                    <img src={selectedEgo.art} alt={`${selectedEgo.name} — иллюстрация обычной атаки`} />
                    <figcaption>Обычная атака</figcaption>
                  </figure>
                  {selectedEgo.corrosionArt && (
                    <figure>
                      <img src={selectedEgo.corrosionArt} alt={`${selectedEgo.name} — иллюстрация коррозии`} />
                      <figcaption>Коррозия</figcaption>
                    </figure>
                  )}
                </div>
                <a
                  href={`https://limbuscompany.wiki.gg/wiki/${encodeURIComponent(selectedEgo.wikiPage)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Открыть E.G.O на Limbus Wiki
                </a>
              </div>
            )}
          </section>
          {egoMedia && selectedEgo.idleSprite && selectedEgo.corrosionSprite && (
            <section className="ego-sprite-gallery" aria-label="Игровые спрайты E.G.O">
              <h2>Игровые спрайты</h2>
              <div className="ego-sprite-grid">
                <figure>
                  <img src={egoAssetUrl(egoSinnerId, selectedEgo.idleSprite)} alt={`${selectedEgo.name} awakening idle sprite`} />
                  <figcaption>Обычная форма · Idle</figcaption>
                </figure>
                <figure>
                  <img src={egoAssetUrl(egoSinnerId, selectedEgo.corrosionSprite)} alt={`${selectedEgo.name} corrosion idle sprite`} />
                  <figcaption>Коррозия · Idle</figcaption>
                </figure>
                {selectedEgo.sprites.map((sprite) => (
                  <figure key={sprite.src}>
                    <img src={egoAssetUrl(egoSinnerId, sprite.src)} alt={`${selectedEgo.name} ${sprite.label} sprite`} />
                    <figcaption>{sprite.label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </main>
      )}
      {showDisclaimer && (
        <div className="disclaimer-backdrop">
          <section
            className="disclaimer-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="disclaimer-title"
            aria-describedby="disclaimer-copy"
            onKeyDown={(event) => {
              if (event.key === 'Escape') setShowDisclaimer(false);
              if (event.key === 'Tab') event.preventDefault();
            }}
          >
            <p className="disclaimer-eyebrow">PROJECT NOTICE</p>
            <h1 id="disclaimer-title">Неофициальный фан-проект</h1>
            <div id="disclaimer-copy">
              <p>
                Этот сайт создан фанатами с помощью GitHub Copilot в GitHub Codespaces.
                Он не связан с Project Moon, не одобрен и не спонсируется компанией.
              </p>
              <p>
                Limbus Company, Project Moon, их персонажи, названия, иллюстрации,
                спрайты, музыка и видео принадлежат Project Moon и соответствующим
                правообладателям. Все права на оригинальные материалы сохранены за ними.
              </p>
              <p className="disclaimer-footnote">
                GitHub, GitHub Copilot и GitHub Codespaces упоминаются только для указания
                инструментов разработки и являются товарными знаками их владельцев.
              </p>
            </div>
            <button type="button" autoFocus onClick={() => setShowDisclaimer(false)}>
              Понятно, продолжить
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
