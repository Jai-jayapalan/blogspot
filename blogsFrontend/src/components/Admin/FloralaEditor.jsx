// components/Admin/FroalaEditorComponent.jsx
import React, { useImperativeHandle, forwardRef, useRef } from 'react';
import FroalaEditor from 'react-froala-wysiwyg';

// Froala CSS
import 'froala-editor/js/plugins.pkgd.min.js';
import 'froala-editor/css/froala_editor.pkgd.min.css';
import 'froala-editor/css/froala_style.min.css';
import 'froala-editor/css/themes/gray.min.css'; // optional
import 'font-awesome/css/font-awesome.css';

const FloralaEditor = forwardRef(({ value, onChange, placeholder = 'Write something amazing...' }, ref) => {
  const editorRef = useRef(null);

  useImperativeHandle(ref, () => editorRef.current?.editor);

  const config = {
    theme: 'gray',
    heightMin: 400,
    heightMax: 600,
    placeholderText: placeholder,
    charCounterCount: true,
    toolbarSticky: true,
    imageUpload: true,
    videoUpload: true,
    fileUpload: true,
    toolbarButtons: {
      moreText: {
        buttons: [
          'bold', 'italic', 'underline', 'strikeThrough', 'subscript', 'superscript', 'fontFamily',
          'fontSize', 'textColor', 'backgroundColor', 'inlineClass', 'inlineStyle', 'clearFormatting'
        ]
      },
      moreParagraph: {
        buttons: [
          'alignLeft', 'alignCenter', 'formatOLSimple', 'alignRight', 'alignJustify', 'formatOL',
          'formatUL', 'paragraphFormat', 'paragraphStyle', 'lineHeight', 'outdent', 'indent', 'quote', '|', 'rightToLeft', 'leftToRight'
        ]
      },
      moreRich: {
        buttons: [
          'insertLink', 'insertImage', 'insertVideo', 'insertTable', 'emoticons', 'fontAwesome', 
          'specialCharacters', 'embedly', 'insertFile', 'insertHR'
        ]
      },
      moreMisc: {
        buttons: [
          'undo', 'redo', 'fullscreen', 'print', 'getPDF', 'spellChecker', 'selectAll', 'html'
        ],
        align: 'right',
        buttonsVisible: 6
      }
    },
    pluginsEnabled: [
      'align', 'charCounter', 'codeBeautifier', 'codeView', 'colors', 'draggable', 'emoticons',
      'entities', 'fontFamily', 'fontSize', 'fullscreen', 'image', 'imageManager', 'inlineClass',
      'inlineStyle', 'lineBreaker', 'link', 'lists', 'paragraphFormat', 'paragraphStyle',
      'quickInsert', 'quote', 'save', 'table', 'url', 'video', 'wordPaste', 'spellChecker', 'print', 'pdf', '|', 'rightToLeft', 'leftToRight'
    ]
  };

  return (
    <div className="froala-editor-wrapper">
      <FroalaEditor
        ref={editorRef}
        tag="textarea"
        config={config}
        model={value}
        onModelChange={onChange}
      />
    </div>
  );
});

export default FloralaEditor;