import { describe, expect, it } from 'vitest'
import { updateLabels, updateRouting } from './internalAPI.js'
import { VideohubState } from './state.js'
import type { InstanceBaseExt } from './types.js'

const createSelf = (state: VideohubState) => {
	const values: Record<string, unknown> = {}
	const self = {
		state,
		setVariableValues: (v: Record<string, unknown>) => Object.assign(values, v),
		checkFeedbacks: () => undefined,
	} as unknown as InstanceBaseExt
	return { self, values }
}

const createState = () => {
	const state = new VideohubState()
	state.updateCounts({ inputCount: 4, outputCount: 4, monitoringCount: 4, serialCount: 0 })
	return state
}

describe('monitoring output variables', () => {
	it('writes monitoring routes to the monitoring output variables, not the primary ones', () => {
		const state = createState()
		const { self, values } = createSelf(state)

		updateRouting(self, state, 'VIDEO MONITORING OUTPUT ROUTING', ['0 2'])

		// monitoring output 1 is output_5 when there are 4 primary outputs
		expect(values['output_5_input_id']).toBe(3)
		expect(values['output_5_input']).toBe('Input 3')
		expect(values['output_1_input_id']).toBeUndefined()
		expect(values['output_1_input']).toBeUndefined()
	})

	it('writes primary routes to the primary output variables', () => {
		const state = createState()
		const { self, values } = createSelf(state)

		updateRouting(self, state, 'VIDEO OUTPUT ROUTING', ['0 1'])

		expect(values['output_1_input_id']).toBe(2)
		expect(values['output_5_input_id']).toBeUndefined()
	})

	it('writes monitoring labels to the monitoring output variables, not the primary ones', () => {
		const state = createState()
		const { self, values } = createSelf(state)

		updateLabels(self, state, 'MONITORING OUTPUT LABELS', ['0 Desk Mon'])

		expect(values['output_5']).toBe('Desk Mon')
		expect(values['output_1']).toBeUndefined()
	})
})
