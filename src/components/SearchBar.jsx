import  { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';

const SearchBar = () => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
   dispatch(setQuery(text));
    setText('');
  }
  
return (
  <form
    onSubmit={(e)=>submitHandler(e)}
    className='mb-6 flex flex-col gap-3 rounded-2xl border border-gray-700/70 bg-linear-to-r from-gray-900/85 via-gray-800/80 to-gray-900/85 p-4 shadow-lg md:flex-row md:items-center'
  >
    <div className='relative flex-1'>
      <span className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'>⌕</span>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        type="text"
        placeholder='Search photos and videos...'
        className='w-full rounded-xl border border-gray-600 bg-gray-900/80 py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40'
      />
    </div>
    <button
      type='submit'
      className='rounded-xl bg-linear-to-r from-purple-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition duration-200 hover:scale-[1.02] hover:from-purple-400 hover:to-cyan-400 active:scale-95'
    >
      Search
    </button>
  </form>
  )
}

export default SearchBar