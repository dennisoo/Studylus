structure TaggedCorner where
  column : Int
  row : Int
  tag : String
  deriving Repr, BEq

def retagCorner (corner : TaggedCorner) (newTag : String) : TaggedCorner :=
  { corner with tag := newTag }
