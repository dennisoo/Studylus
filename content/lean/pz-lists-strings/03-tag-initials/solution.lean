def tagInitials (sep : String) (labels : List String) : String :=
  let initials := labels.filterMap (fun label =>
    label.toList.head?.map (fun c => String.singleton c))
  String.intercalate sep initials
