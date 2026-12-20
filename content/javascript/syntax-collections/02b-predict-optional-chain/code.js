const a = { profile: { city: "Berlin" } };
const b = { profile: null };
console.log(a?.profile?.city ?? "unknown");
console.log(b?.profile?.city ?? "unknown");
