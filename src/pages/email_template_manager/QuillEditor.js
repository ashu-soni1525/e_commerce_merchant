import ErrorMessage from 'components/ErrorMessage';
import React from 'react';
import { Controller } from 'react-hook-form';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; 

const QuillEditor = ({
  name,
  controlField,
  defaultValue,
  placeholder,
  readOnly,
  t,
  errors,
}) => {
  return (
    <div className="md:py-4 sm:px-2 sm:py-3 md:px-7 px-2">
      <Controller
        name={name}
        control={controlField}
        defaultValue={defaultValue}
        rules={{
          required: t('CONTENT_IS_REQUIRED'),
          validate: (value) => {
            const strippedContent = value.replace(/<[^>]*>?/gm, '').trim();
            return strippedContent.length > 0 || t('CONTENT_IS_REQUIRED');
          },
        }}
        render={({ field }) => (
          <>
            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {name === 'description' ? 'Content' : 'Keyword'}
              {name === 'description' && <span className="text-red-500">*</span>}
            </label>
            <ReactQuill
              modules={{
                toolbar: [
                  [{ header: '1' }, { header: '2' }, { font: [] }],
                  [{ size: [] }],
                  ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                  [
                    { list: 'ordered' },
                    { list: 'bullet' },
                    { indent: '-1' },
                    { indent: '+1' },
                  ],
                  ['link', 'image', 'video'],
                  ['clean'],
                ],
              }}
              theme="snow"
              placeholder={placeholder}
              {...field}
              readOnly={readOnly}
            />
            <ErrorMessage message={errors?.[name]?.message} />
          </>
        )}
      />
    </div>
  );
};

export default QuillEditor;
