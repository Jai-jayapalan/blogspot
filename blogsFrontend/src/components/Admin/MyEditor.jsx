import React, { useEffect, useRef } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';


const fonts = [
  { name: 'Arial', value: 'arial' },
  { name: 'Comic Sans', value: 'comic-sans' },
  { name: 'Courier New', value: 'courier-new' },
  { name: 'Georgia', value: 'georgia' },
  { name: 'Helvetica', value: 'helvetica' },
  { name: 'Lucida', value: 'lucida' },
  { name: 'Times New Roman', value: 'times-new-roman' },
  { name: 'Verdana', value: 'verdana' },
  { name: 'Poppins', value: 'poppins' },
  { name: 'Roboto', value: 'roboto' }
];

const Font = Quill.import('formats/font')
Font.whitelist = fonts.map(font => font.value)
Quill.register(Font, true)

const fontSizeStyle = Quill.import('attributors/style/size');
fontSizeStyle.whitelist = ['12px', '14px', '16px', '18px', '20px', '24px', '32px'];
Quill.register(fontSizeStyle, true);

const QuillEditor = ({ value, onChange, placeholder = 'Write something amazing...' }) => {
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: 'snow',
        placeholder,
        modules: {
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
              [{ 'align': [] }],
              ['link', 'image', 'video'],
              ['clean'],
              [{ 'font': fonts.map(font => font.value) }],
            ],
            handlers: {
              'font': (value) => {
                const quill = this.quill
                quill.format('font', value)
              }
            }
          }
      }});

      // Set initial value if provided
      if (value) {
        quillRef.current.root.innerHTML = value;
      }

      // Listen for changes
      quillRef.current.on('text-change', () => {
        if (onChange) {
          onChange(quillRef.current.root.innerHTML);
        }
      });
    }
  }, []);

  return (
    <div className="quill-editor">
        <style>
            {`
          ${fonts.map(font => `
            .ql-font-${font.value} {
              font-family: ${font.name}, ${font.value.includes('sans') ? 'sans-serif' : 'serif'};
            }
          `).join('')}
        `}
        </style>
      <div ref={editorRef} style={{ minHeight: '300px' }} />
    </div>
  );
};

export default QuillEditor;