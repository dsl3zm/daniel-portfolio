import { Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './projects-page.component.html',
  styleUrl: './projects-page.component.scss'
})
export class ProjectsPageComponent {
  projects = signal([
    {
      title: 'Conquest',
      description: 'A turn-based world-domination strategy game for Android, built with Kotlin and Jetpack Compose. ' +
        'It has seven maps, CPU opponents at three difficulty levels, and pass-and-play for up to six players',
      image: 'conquest.jpg',
      link: 'https://github.com/dsl3zm/conquest'
    },
    {
      title: 'Blackjack',
      description: 'A casino-style blackjack game for Android, built with Kotlin and Jetpack Compose. ' +
        'It has a six-deck shoe, splits, double downs, and a bankroll that carries over between sessions',
      image: 'blackjack.jpg',
      link: 'https://github.com/dsl3zm/blackjack'
    },
    {
      title: 'Spotlight search for linux',
      description: 'I created a version of spotlight search for linux using python and ' +
        'gtk 4. It allows users to quickly search for files and applications on their linux system',
      image: 'spotlight-search.png',
      link: 'https://github.com/dsl3zm/finder-linux/'
    },
    {
      title: 'Portfolio website',
      description: 'Created a small portfolio website using angular 21',
      image: 'portfolio-website.png',
      link: 'https://github.com/dsl3zm/daniel-portfolio'
    },
    {
      title: 'Recipe Scraper',
      description: 'Created a quick python script using both gemini and an off-the-shelf recipe scraper ' +
      'to scrape recipes in json format and upload them to google drive',
      image: 'recipe-scraper.png',
      link: 'https://github.com/dsl3zm/recipe-scraper'
    }
  ]);
}
