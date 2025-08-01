import slugify from 'slugify'
import { Link } from 'react-router-dom';
import { FaRegEye } from 'react-icons/fa';
import { useAppContext } from '@/context/AppContext';

const BlogCard = ({blog}) => {
  
  const { theme } = useAppContext()
  
  const { title, description, category, image, _id, imageAlt, views }=blog;
  const slug = slugify(title, { lower: true, strict: true });
  const categorySlug = slugify(category, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });

  return (
    <Link to={`/blog/${categorySlug}/${slug}`} className={`w-full rounded-lg border-0 ${theme === 'light' ? 'border-none' : ''}
     overflow-hidden shadow hover:scale-102 hover:shadow-primary/25 duration-300 cursor-pointer dark:border-gray-700 
     dark:border-2 hover:border-0`}>
      <img src={image} alt={imageAlt || 'Blog-thumbnail'} className='aspect-video'/>
      <div className='flex justify-between items-center px-5'>
        <span className='mt-4 px-3 py-1 inline-block bg-primary/20 rounded-full 
        text-primary text-xs'>{category}</span>
        <div className="mt-auto flex justify-end items-center text-xs text-gray-500 gap-1">
            <FaRegEye className="text-[13px]" />
            <span>{views}</span>
        </div>
      </div>
      <div className='p-5'>
        <h5 className='mb-2 font-medium text-gray-900'>{title}</h5>
        <p className='mb-3 text-xs text-gray-600 ' dangerouslySetInnerHTML={{"__html": description.slice(0,80)}}></p>
      </div>
    </Link>
  )
}

export default BlogCard;