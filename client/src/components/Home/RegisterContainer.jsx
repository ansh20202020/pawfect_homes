import React from 'react'
import Cards from './Cards'
const RegisterContainer = () => {
  return (
    <div>
      <div className='register-container'>
        <div className='h1-para'>
          <h1>Sign-up For a PawfectHomes Account</h1>
          <p>Create your free account, and get ready to connect safely with thousands of adopters and pawfects</p>
        </div>
        <div className='button-container'>
          <a href='https://dev-xtvbgva22tfmndj3.us.auth0.com/u/login?state=hKFo2SAxTzZtVUM5ME5vcWZSUWNFT2VOR21obUx1c3IzT2NObaFur3VuaXZlcnNhbC1sb2dpbqN0aWTZIHFsTXZXNUc5dUc5eXVVdVBFNG9vWTNYNGZ1UnFIekc4o2NpZNkgREFxSzhWdFk3MnMxT3JWUHlWdTlhTFNxR21jNVZFNjc'>
          <button className='btn-btn-signup'>Sign-Up</button>
          </a>
        </div>
      </div>
      <div className='cards-container-heading'>
        <h1>Why Choose PawfectHomes?</h1>
        <p>Because we enable direct pet adoption, from one good home to another.</p>
      </div>
      <div className='c'>
        <Cards
          title="Kind To Everyone"
          url="https://static.vecteezy.com/system/resources/previews/011/191/929/original/two-simple-heart-icon-png.png"
          p="We believe that
every pet deserves to be safe, loved and respected
people who are great candidates for adoption shouldn't be put off by complicated processes or one-size-fits-all rules
people who need to rehome their pets should be empowered to do so without being judged"
          li="KNOW MORE"
        />
        <Cards
          title="Advocate Adoption"
          url="https://brookhurstanimal.com/wp-content/uploads/brookhurstanimal-logo-final-circle-300x294.png.webp"
          p="This value sits at the heart of everything we do.

Adoption reduces the demand for puppy farming, industrial-scale breeding, illegal pet imports and other forms of exploitation and abuse.

We’re proud supporters of #AdoptDontShop."
        />
        <Cards
          title="Responsible Rehoming"
          url="https://png.pngtree.com/png-vector/20220527/ourmid/pngtree-premium-medal-icon-simple-vector-png-image_4757479.png"
          p="We’re champions of rehoming. But not at any cost.

We believe in finding the right match between adopters and pets, not taking risks or rushing.

We always prioritise pet welfare. And we offer a safer, more ethical and professional alternative to online marketplaces like Preloved, Pets4Homes, Facebook and Gumtree.
"
        />
      </div>
    </div>
  )
}

export default RegisterContainer
