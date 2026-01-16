Playwright Assurance Test
===================

This is an automated test pack to interact with the [sauce labs demo app](https://www.saucedemo.com/). Please take time
to familiarise yourself with the demo application. Different users for testing scenarios can be found on the demo app
homepage.

## Prerequisites:

To run the tests in this pack, you will need to install Node.

Instructions on how to do so are below:

### Node

- If one doesn't exist already, create the file '~/.zshrc`

> curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

- Verify installation

> command -v nvm

- Install node

> nvm install node

- Verify version installed

> node --version

- Install playwright

> npx playwright install

### Running the tests

> npm test