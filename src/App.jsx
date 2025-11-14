import { ErrorBoundary } from "react-error-boundary";
import { Header } from "./components/Header.jsx";
import { useHashNavigation } from "./hooks/useHashNavigation.js";
import { Contact } from './pages/Contact.jsx';
import { Home } from './pages/Home';
import { NotFound } from "./pages/Notfound.jsx";
import { Alert } from "./components/Alert.jsx";
import { lazy, Suspense } from "react";
import PropTypes from 'prop-types';

function App() {

  const { page, param } = useHashNavigation();
  const pageContent = getPageContent(page, param);

  return <>
    <Header page={page} />
    <div className="container my-3">
      <ErrorBoundary FallbackComponent={PageError}>{pageContent}</ErrorBoundary>
    </div>
  </>;
}
function PageError({error}) {
    return <Alert type="danger">{error.toString()}</Alert>
}

PageError.propTypes = {
    error: PropTypes.object.isRequired
};

function getPageContent(page, param) {
  switch (page) {
    case "home":
      return <Home />;
    case "single": {
      const SingleLazy = lazy(() => import('./pages/Single.jsx'))
      return <Suspense fallback={<div>Chargement des données en cours</div>}>
        <SingleLazy postId={param} />
      </Suspense>;
    }
    case "contact":
      return <Contact />;
    default:
      return <NotFound page={page} />;
  }
}

export default App;
