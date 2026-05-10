import axios from 'axios';

async function testSearch() {
  try {
    const query = 'Tom Cruise';
    console.log(`Testing search for: ${query}`);
    
    // Testing the backend search endpoint
    const response = await axios.get(`http://localhost:5000/api/movies/search?q=${encodeURIComponent(query)}`);
    
    console.log('--- Search Results ---');
    console.log(`Movies found: ${response.data.results?.length || 0}`);
    console.log(`People found: ${response.data.people?.length || 0}`);
    
    if (response.data.people && response.data.people.length > 0) {
      console.log('First person match:', response.data.people[0].name);
    } else {
      console.log('❌ NO PEOPLE FOUND IN RESULTS');
    }
  } catch (error) {
    console.error('❌ Search test failed:', error.message);
    if (error.response) {
      console.error('Data:', error.response.data);
    }
  }
}

testSearch();
