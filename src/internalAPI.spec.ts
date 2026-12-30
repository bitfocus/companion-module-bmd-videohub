import { describe, it, expect, vi } from 'vitest'
import { VideohubState } from './state.js'
import { updateLabels, updateRouting } from './internalAPI.js'
import type { InstanceBaseExt } from './types.js'

function makeSelf() {
	const state = new VideohubState()
	state.updateCounts({ inputCount: 2, outputCount: 2, monitoringCount: 2 })
	const setVariableValues = vi.fn()
	const self = {
		state,
		setVariableValues,
		checkFeedbacks: vi.fn(),
	} as unknown as InstanceBaseExt
	return { self, state, setVariableValues }
}

describe('monitoring outputs', () => {
	it('writes monitoring output routing to the monitoring output variables', () => {
		const { self, state, setVariableValues } = makeSelf()

		updateRouting(self, state, 'VIDEO MONITORING OUTPUT ROUTING', ['0 1'])

		const vars = setVariableValues.mock.calls[setVariableValues.mock.calls.length - 1]?.[0]
		expect(vars).toEqual(
			expect.objectContaining({
				output_3_input: 'Input 2',
				output_3_input_id: 2,
			}),
		)
		expect(vars.output_1_input).toBeUndefined()
		expect(vars.output_1_input_id).toBeUndefined()
		expect(state.getMonitoringOutput(0)?.route).toBe(1)
	})

	it('writes monitoring output labels to the monitoring output variables', () => {
		const { self, state, setVariableValues } = makeSelf()

		updateLabels(self, state, 'MONITORING OUTPUT LABELS', ['0 Monitor One'])

		const vars = setVariableValues.mock.calls[setVariableValues.mock.calls.length - 1]?.[0]
		expect(vars.output_3).toBe('Monitor One')
		expect(vars.output_1).toBeUndefined()
	})
})
