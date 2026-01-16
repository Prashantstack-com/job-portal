import { Link } from "react-router-dom";
import { Button } from "./ui/button";

import { SignedOut, SignedIn, UserButton} from "@clerk/clerk-react";
import { PenBox } from "lucide-react";

import { useState } from "react";

const Header = () => {
const [showSignIn, setShowSignIn] = useState(false);

  return (
    <>
      <nav className='py-4 flex justify-between items-center'>
        <Link to='/'>
          <img src='/logo-dark.png' className='h-20' alt='hirredLogo' />
        </Link>

        <div className="flex gap-8">
          <SignedOut>
            <Button variant='outline'>Login </Button>
          </SignedOut>

          <SignedIn>
            {/* condition to apply */}
            {<Button variant="destructive" className="rounded-full">
              <PenBox size={20} className="mr-2"></PenBox>
              Post a Job
            </Button>}
            <Link to="/postJob">
            </Link>
            <UserButton />
          </SignedIn>
        </div>
      </nav>
    </>
  );
};

export default Header;
