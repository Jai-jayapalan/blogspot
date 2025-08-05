import React, { useEffect, useImperativeHandle, forwardRef, useRef } from 'react';
import { Helmet } from 'react-helmet';
import ReactQuill, {Quill} from 'react-quill-new';
import ImageResize from 'quill-image-resize-module-react';
import ImageUploader from 'quill-image-uploader';
import 'react-quill-new/dist/quill.snow.css';

const fonts = [
  { name: 'Arial', value: 'arial', family: 'Arial, sans-serif' },
  { name: 'Comic Sans MS', value: 'comic-sans', family: '"Comic Sans MS", cursive, sans-serif' },
  { name: 'Courier New', value: 'courier-new', family: '"Courier New", Courier, monospace' },
  { name: 'Georgia', value: 'georgia', family: 'Georgia, serif' },
  { name: 'Helvetica', value: 'helvetica', family: 'Helvetica, sans-serif' },
  { name: 'Lucida Sans', value: 'lucida', family: '"Lucida Sans Unicode", "Lucida Grande", sans-serif' },
  { name: 'Times New Roman', value: 'times-new-roman', family: '"Times New Roman", Times, serif' },
  { name: 'Verdana', value: 'verdana', family: 'Verdana, sans-serif' },
  { name: 'Poppins', value: 'poppins', family: '"Poppins", sans-serif' },
  { name: 'Roboto', value: 'roboto', family: '"Roboto", sans-serif' }
];

// const Font = Quill.import('formats/font');
// Font.whitelist = fonts.map(font => font.value);
// Quill.register(Font, true);

const fontSizeStyle = Quill.import('attributors/style/size');
fontSizeStyle.whitelist = ['12px', '14px', '16px', '18px', '20px', '24px', '32px'];
Quill.register(fontSizeStyle, true);

Quill.register('modules/imageResize', ImageResize)
Quill.register('modules/imageUploader', ImageUploader);

const QuillEditor = forwardRef(({ value, onChange, placeholder = 'Write something amazing...' }, ref) => {
  const editorRef = useRef(null);
  const quillInstanceRef = useRef(null);

  useImperativeHandle(ref, () => quillInstanceRef.current);

  const modules = {
    toolbar: {
      container: [
        ['bold', 'italic', 'underline', 'strike'],
        ['blockquote', 'code-block'],
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        [{ 'script': 'sub' }, { 'script': 'super' }],
        [{ 'indent': '-1' }, { 'indent': '+1' }],
        [{ 'direction': 'rtl' }],
        [{ 'size': ['small', false, 'large', 'huge'] }],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'align': [] }], // ✅ this includes center align
        ['link', 'image', 'video'],
        ['clean'],
        [{ 'font': fonts.map(font => font.value) }],
      ],
       imageResize: {
                modules: ['Resize', 'DisplaySize', 'Toolbar']
       },
      resize: {
        locale: {},
      },
      formats: [
        'image',
      ],
    }
  }

  const formats = [
          'font', 'size', 'bold', 'italic', 'underline', 'strike',
          'blockquote', 'code-block', 'header',
          'list', 'script', 'indent', 'direction',
          'color', 'background', 'align',
          'link', 'image', 'video'
  ]
  
  useEffect(() => {
    if (!quillInstanceRef.current && editorRef.current) {
      quillInstanceRef.current = new Quill(editorRef.current, {
        theme: 'snow',
        placeholder,
      });

      if (value) {
        quillInstanceRef.current.root.innerHTML = value;
      }

      quillInstanceRef.current.on('text-change', () => {
        if (onChange) {
          onChange(quillInstanceRef.current.root.innerHTML);
        }
      });
    }
  }, []);

  return (
    <>
      <Helmet>
        <link href="https://fonts.googleapis.com/css2?family=Roboto&family=Poppins&display=swap" rel="stylesheet" />
      </Helmet>
      <div className="quill-editor">
        <style>
          {
            `.ql-snow .ql-picker.ql-font {
              font-size: 14px; /* controls dropdown picker text size */
            }
            .ql-snow .ql-picker.ql-font .ql-picker-label::before,
            .ql-snow .ql-picker.ql-font .ql-picker-item::before {
              font-size: 14px; /* controls item size inside dropdown */
            }`
          }
          {fonts.map(font => `
            .ql-snow .ql-picker.ql-font .ql-picker-label[data-value="${font.value}"]::before,
            .ql-snow .ql-picker.ql-font .ql-picker-item[data-value="${font.value}"]::before {
              content: "${font.name}";
              text-size: "${5}";
              font-family: ${font.family};
            }

            .ql-font-${font.value} {
              font-family: ${font.family};
            }
          `).join('\n')}
        </style>
        <ReactQuill modules={modules} formats={formats} value={value} onChange={onChange} />
      </div>
    </>
  );
});

export default QuillEditor;