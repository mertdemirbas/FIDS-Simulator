import test from 'node:test';
import assert from 'node:assert/strict';
import {formatTime,visibleFlights,updateFlight,displayInfo,sample} from './model.mjs';
test('time rollover',()=>assert.equal(formatTime(1500),'01:00'));
test('negative time',()=>assert.equal(formatTime(-1),'23:59'));
test('direction filter and sort',()=>assert.deepEqual(visibleFlights(sample,'arrivals').map(f=>f.id),['AR001','AR002','AR003']));
test('immutable patch and protected identity',()=>{const r=updateFlight(sample,'DE001',{gate:'Z99',id:'oops',direction:'arrivals'});assert.equal(r[0].gate,'Z99');assert.equal(r[0].id,'DE001');assert.equal(r[0].direction,'departures');assert.equal(sample[0].gate,'A12')});
test('translation',()=>assert.equal(displayInfo(sample[0],'tr',false),'Biniş başladı'));
test('estimated time',()=>assert.equal(displayInfo(sample[2],'en',true),'10:25'));
