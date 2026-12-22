import NavigationComponents from './NavigationComponents';

const RootLayoutBody = ({ children, footer }) => {
  return (
    <div className="min-h-screen flex-1">
      <NavigationComponents footer={footer}>{children}</NavigationComponents>
    </div>
  );
};

export default RootLayoutBody;
