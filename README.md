# companion-module-bmd-videohub

See HELP.md and LICENSE

**Changes in v3.3.0**

- Increase supported input and output counts beyond what BMD supports.

**Changes in v3.2.0**

- Add command queue, to limit number of in flight messages to a number the videohub can handle without dropping any.
  This should improve reliability of the module when firing many actions at once

**Changes in v3.1.0**

- Add variables for the id of the selected destination/source #54
- Add actions & presets to step the selected destination/source, for rotary encoders #49
- fix for stale connections failing to reconnect

**Changes in v3.0.1**

- fix permissions error in `Route File` actions #70
- fix `If the Specified source is queued for a take` feedback offset by 1 #71
- suppress preset warnings

**Changes in v3.0.0**

- Update module api
- This supports expressions is most action/feedback fields

**Changes in v2.6.0**

- Reword actions & feedback names to be more uniform and clearer
- Add option to toggle locks
- Add feedbacks for lock states

**Changes in v2.5.0**

- Add option to force unlock

**Changes in v2.4.0**

- Routing from variables
- Lock/unlock outputs and serialports
- Fix: 'weird response from videohub NAK'
- Improve naming of monitor outputs
- Update tooling

**Changes in v2.3.0**

- Add variables for routed input ids

**Changes in v2.2.0**

- Bonjour device discovery

**Changes in v2.1.3**

- Size changes not applying correctly

**Changes in v2.1.2**

- Send PING message on an interval to avoid disconnects

**Changes in v2.1.1**

- Fix crash for larger models

**Changes in v2.1.0**

- Convert feedbacks to boolean feedbacks

**Changes in v2.0.0**

- Update to Companion 3.0

**Changes in v1.4.0**

- Added ability to route source based on a source routed to given destination.

**Changes in v1.3.0**

- Added ability to read and write routing table to a disk file.
- Added 'Return to previous Route' as a release action

**Changes in v1.2.0**

- Moved to split files structure for actions, feedback, presets, and variables.
- **companion-module-bmd-multiview16 extends this module.** Future changes require testing against both modules.

**Changes in v1.1.0**

- Module in ES6 format
