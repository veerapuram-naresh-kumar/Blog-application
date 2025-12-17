import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter,RouterProvider,Navigate } from 'react-router-dom';
//for styling
import 'bootstrap/dist/css/bootstrap.css';
import './index.css';
import Rootlayout from './components/Rootlayout.jsx';
import Home from './components/common/Home.jsx';
import Signin from './components/common/Signin.jsx';
import Signup from './components/common/Signup.jsx';
import UserProfile from './components/user/UserProfile.jsx';
import AuthorProfile from './components/author/AuthorProfile.jsx';
import Articles from './components/common/Articles.jsx';
import ArticleByID from './components/common/ArticleByID.jsx';
import PostArticle from './components/author/PostArticel.jsx';
import UserAuthorContext from './contexts/UserAuthorContext.jsx';

const browserRouterObj = createBrowserRouter([
  {  
    path: "/",
    element: (
      <UserAuthorContext>
         <Rootlayout />
      </UserAuthorContext>
    ),
    children: [
      { path: "", element: <Home /> },
      { path: "signin", element: <Signin /> },
      { path: "signup", element: <Signup /> },
      { 
        path: "user-profile/:email",
        element: <UserProfile />,
        children: [
          { path: "articles", element: <Articles /> },
          { path: ":articleId", element: <ArticleByID /> },
          { path:"", element:<Navigate to="articles" /> }
        ]
      },
      {
        path: "author-profile/:email",
        element: <AuthorProfile />,
        children: [
          { path: "articles", element: <Articles /> },
          { path: ":articleId", element: <ArticleByID /> },
          { path: "article", element: <PostArticle /> },
          { path:"", element:<Navigate to="articles" /> }
        ]
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
<StrictMode>
  <RouterProvider router={browserRouterObj} />
</StrictMode>

);
