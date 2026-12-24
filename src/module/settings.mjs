import { CFG } from './config.mjs';
import { toggleCombatUnpause } from './unpause.mjs';
import { togglePauseControl } from './pausedCombat.mjs';
import { togglePauseRestore } from './pauseRestore.mjs';

export function registerSettings() {
	game.settings.register(CFG.id, 'unpauseOnReady', {
		name: 'BT - Pause Control.Unpause.OnReady',
		hint: 'BT - Pause Control.Unpause.OnReadyHint',
		default: false,
		type: Boolean,
		scope: 'world',
		config: true,
	});

	game.settings.register(CFG.id, 'unpauseOnCombat', {
		name: 'BT - Pause Control.Unpause.OnCombat',
		hint: 'BT - Pause Control.Unpause.OnCombatHint',
		default: false,
		type: Boolean,
		scope: 'world',
		config: true,
		onChange: toggleCombatUnpause,
	});

	game.settings.register(CFG.id, 'pausedCombat', {
		name: 'BT - Pause Control.Pause.CombatControl',
		hint: 'BT - Pause Control.Pause.CombatControlHint',
		default: false,
		type: Boolean,
		scope: 'world',
		config: true,
		onChange: togglePauseControl,
	});

	game.settings.register(CFG.id, 'restorePause', {
		name: 'BT - Pause Control.Pause.Restore',
		hint: 'BT - Pause Control.Pause.RestoreHint',
		default: false,
		type: Boolean,
		scope: 'world',
		config: true,
		onChange: togglePauseRestore,
	});
}
