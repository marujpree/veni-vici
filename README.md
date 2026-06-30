# Web Development Project 4 - *Veni Vici*

Submitted by: **Santiago Reyes**

This web app: lets you discover random dog breeds pulled from The Dog API. Click "Discover" to fetch a new dog with its breed, origin, temperament, and life span. Click on the breed or origin to ban that value — banned dogs won't show up again until you un-ban them by clicking the chip in the ban list. A history panel keeps track of every dog you've seen this session.

Time spent: **5** hours spent in total

## Required Features

The following **required** functionality is completed: 
S
- [x] **Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data**
  - The type of attribute displayed for each image should be consistent across API calls (i.e. if you are using a cat API, and display the color, breed, and age in response to an initial API call, subsequent button clicks should also result in the color, breed, and age being displayed)
- [x] **Only one item/data from API call response is viewable at a time and at least one image is displayed per API call**
  - A single result of an API call is displayed at a time 
  - Displayed attributes should match the displayed image (i.e., if showing a picture of a Siamese cat and the attribute breed, the displayed breed should be 'Siamese' not 'Ragdoll' or another breed that doesn't match)
  - There is at least one image per API call
- [x] **API call response results should appear random to the user**
  - Clicking on the API call button should generate a seemingly random new result each time
  - Note: Repeat results are permitted but the API used should have a reasonably large amount of data and repeats should not be frequent
- [x] **Clicking on a displayed value for one attribute adds it to a displayed ban list**
  - At least one attribute for each API result should be clickable
  - Clicking on a clickable attribute not on the ban list, should immediately add it to the ban list 
  - Clicking on an attribute in the ban list should immediately remove it from the ban list 
- [x] **Attributes on the ban list prevent further images/API results with that attribute from being displayed**
  - Clicking on the API call button should not result in any image/attributes with attribute values in the ban list being displayed (ex. Using a cat API, if the ban list includes the value 'Siberian' for the breed attribute, clicking on the Discover button should never result in a Siberian cat being displayed)
  - Note: More attribute values on the ban list may result in a higher frequency of repeat results
  -  [ ] _To ensure an accurate grade, your recording **must** show that when clicked, an attribute in the ban list is immediately removed from the list of banned attributes_


The following **optional** features are implemented:

- [x] Multiple types of attributes are clickable and can be added to the ban list
  - Both **Breed** and **Origin** are clickable and bannable
- [x] Users can see a stored history of their previously displayed results from this session
  - A dedicated History panel displays every previous image/breed seen before
  - Each time the Discover button is clicked, the history updates with the newest result

The following **additional** features are implemented:

* [x] Banned attribute chips visually mark the matching attribute on the currently displayed card (struck-through) when applicable
* [x] Discover button shows a loading state and retries automatically (up to 25 attempts) to find a non-banned result before surfacing an error

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ...  
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

Built with React + Vite, using [The Dog API](https://www.thedogapi.com/) (`/images/search?has_breeds=true`) for data. Because the ban list is checked client-side, the fetch logic in `src/dogApi.js` retries the request (up to 25 times) until it gets back a dog whose breed and origin aren't banned, then throws an error if none is found — describe any challenges you ran into here.

## License

    Copyright [yyyy] [name of copyright owner]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
