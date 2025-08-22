import axios from "axios"
import { useEffect,useState } from "react"

function useFetch(url) {
    const [posts, setPosts] = useState([]);
    const [isError, setIsError] = useState(null);
    const [isLoading, setIsLoading] = useState(null);
  

    const getPosts = async () => {
        try {
          setIsError(false);
          setIsLoading(true);
          const results = await axios(url);
          setPosts(results.data.data);
          setIsLoading(false);
        } catch (error) {
          setIsError(true);
        }
      };
    
      useEffect(() => {
        getPosts();
      }, [url]);

      return {posts,isError,isLoading}
}

export default useFetch