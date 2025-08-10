const PageWrapper = ({ children }) => {
  return (
    <div className='flex flex-1 rounded-xl p-6 sm:flex-row items-center justify-center'>
      {children}
    </div>
  );
};

export default PageWrapper;
