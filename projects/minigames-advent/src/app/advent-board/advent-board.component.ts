import { Component } from '@angular/core';
import { AdventScenario, AdventScenarioEmpty } from '../shared/advent-scenario.model';
import { AdventScenarioService } from '../advent-scenario.service';
import { AdventServiceInitiatorService } from '../advent-service-initiator.service';

@Component({
    selector: 'app-advent-board',
    templateUrl: './advent-board.component.html',
    styleUrls: ['./advent-board.component.css'],
    standalone: false
})
export class AdventBoardComponent {
  scenarios: AdventScenario[] = [];
  numberedCells: string[][] = [
    ['2027-12-04', '2027-12-17', '2027-12-23', '2027-12-16'],
    ['2027-12-03', '2027-12-06', '2027-12-22', '2027-12-07'],
    ['2027-12-09', '2027-12-19', '2027-12-15', '2027-12-05'],
    ['2027-12-21', '2027-12-01', '2027-12-14', '2027-12-20'],
    ['2027-12-02', '2027-12-11', '2027-12-24', '2027-12-12'],
    ['2027-12-13', '2027-12-18', '2027-12-08', '2027-12-10']
  ];
  backgroundurl: string = "";

  constructor(private service: AdventScenarioService, private initiatorService: AdventServiceInitiatorService) {
    this.initiatorService.initiateScenariosIfNotExisting();
    this.scenarios = this.service.loadScenarios();
    let group = localStorage.getItem('group');
    this.backgroundurl = `assets/background/background-${group}.jpg`;
  }

  getScenario(prefix: string): AdventScenario {
    let filtered = this.scenarios.filter(s => s.prefix === prefix);
    if (filtered.length === 0) {
      return new AdventScenarioEmpty(prefix);
    }
    return filtered[0];
  }

  clearScenario() {
    localStorage.clear();
    this.reinitScenario();
  }

  reinitScenario() {
    this.initiatorService.initiateScenarios();
  }
}
