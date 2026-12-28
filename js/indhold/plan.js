import {DAG1} from './dag1.js'; import {DAG2} from './dag2.js';
export const DAGE = [DAG1, DAG2];
export const PLAN = DAGE.map(d => ({id: d.id, trin: d.trin.filter(t => t.id !== 'slut').map(t => ({id: t.id}))})); // til js/forloeb.js, hvor 'slut' er et fast ord
