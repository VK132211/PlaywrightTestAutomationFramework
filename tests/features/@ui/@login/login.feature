@smoke
Feature: Customer login
  Customers can sign in to their account.

  @slow
  Scenario: Sign in with the configured valid user
    Given the login page is open
    When I sign in as account "validUser"
    Then the account name should be "Ffaga gdgdg"
