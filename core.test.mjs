import test from 'node:test';import assert from 'node:assert/strict';
import {measure,fit,blinkStep} from '../core.mjs';
test('missing face clears expression readings',()=>assert.equal(measure(null),null));
test('measures observable facial movements, not emotion',()=>{let r=measure([{categoryName:'mouthSmileLeft',score:.8},{categoryName:'mouthSmileRight',score:.6},{categoryName:'browDownLeft',score:.4},{categoryName:'browDownRight',score:.2}]);assert.equal(r.smile,70);assert.equal(r.brow,30);assert.equal(r.frown,0)});
test('overlay fits landscape video in portrait stage',()=>assert.deepEqual(fit(300,400,1920,1080),{x:0,y:115.625,w:300,h:168.75}));
test('blink counter uses hysteresis',()=>{let s=blinkStep({count:0,closed:false},.8);assert.deepEqual(s,{count:1,closed:true});s=blinkStep(s,.7);assert.equal(s.count,1);s=blinkStep(s,.1);assert.equal(s.closed,false);assert.equal(blinkStep(s,.8).count,2)});
