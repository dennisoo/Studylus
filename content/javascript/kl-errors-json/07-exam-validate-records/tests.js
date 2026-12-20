function run(mod, testCase) {
  testCase(
    'validUsersFromJson(\'[{"name":"Ada","age":30},{"name":"","age":20},{"name":"Bob","age":-1}]\')',
    () => mod.validUsersFromJson('[{"name":"Ada","age":30},{"name":"","age":20},{"name":"Bob","age":-1}]'),
    [{ name: "Ada", age: 30 }]
  );
  testCase("validUsersFromJson('{bad}')", () => mod.validUsersFromJson("{bad}"), []);
  testCase('validUsersFromJson(\'[{"name":"Lin","age":0}]\')', () => mod.validUsersFromJson('[{"name":"Lin","age":0}]'), [{ name: "Lin", age: 0 }]);
  testCase("validUsersFromJson('{}')", () => mod.validUsersFromJson("{}"), []);
}
