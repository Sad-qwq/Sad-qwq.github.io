'use strict';

// Hexo Pro 2.0.0 inserts uploaded/library/pasted images without notifying its
// autosave callback. Patch the served bundle, leaving installed packages intact.
module.exports = function patchEditorClient(source) {
  const replacements = [
    [
      'function te(e){var t=e.initValue,n=e.handleChangeContent',
      'function te(e){function cyanotypeNotifyEditorChange(editor){e.handleChangeContent(editor.getValue())}var t=e.initValue,n=e.handleChangeContent'
    ],
    [
      'Se.insertValue("\\n![".concat(r,"](").concat(c,")\\n")),Se.tip(',
      'Se.insertValue("\\n![".concat(r,"](").concat(c,")\\n")),cyanotypeNotifyEditorChange(Se),Se.tip('
    ],
    [
      'Se.insertValue("\\n![".concat(e.name,"](").concat(n,")\\n")),C(!1)',
      'Se.insertValue("\\n![".concat(e.name,"](").concat(n,")\\n")),cyanotypeNotifyEditorChange(Se),C(!1)'
    ],
    [
      'r.insertValue("\\n![".concat(c,"](").concat(o,")")),r.tip(',
      'r.insertValue("\\n![".concat(c,"](").concat(o,")")),cyanotypeNotifyEditorChange(r),r.tip('
    ]
  ];
  for (const [before, after] of replacements) {
    if (source.split(before).length !== 2) {
      throw new Error('Hexo Pro editor changed: review the image autosave compatibility patch.');
    }
    source = source.replace(before, after);
  }
  return source;
};
