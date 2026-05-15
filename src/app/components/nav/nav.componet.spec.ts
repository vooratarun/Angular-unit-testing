import { ComponentFixture, ComponentFixtureAutoDetect, TestBed, fakeAsync, flush } from "@angular/core/testing"
import { NavComponent } from "./nav.component"
import { Router, RouterLink, provideRouter } from "@angular/router"
import { routes } from "../../app.routes"
import { By } from "@angular/platform-browser"



// Verifies router-link rendering and navigation behavior in NavComponent.
describe("NavComponent", () => {
    let fixture: ComponentFixture<NavComponent>
    let component: NavComponent
    let router: Router;
    let linkDes: any
    let routerLinks: any

    // Creates a fresh component and router test environment before each case.
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [
                NavComponent
            ],
            providers: [
                provideRouter(routes),
                {provide:ComponentFixtureAutoDetect,useValue:true}
            ]
        }).compileComponents()

        fixture = TestBed.createComponent(NavComponent)
        component = fixture.componentInstance
        router = TestBed.inject(Router)
        // Collect anchor DebugElements that have the RouterLink directive attached.
        linkDes = fixture.debugElement.queryAll(By.directive(RouterLink));
        // Resolve each RouterLink instance so route targets can be asserted directly.
        routerLinks = linkDes.map((de: any) => de.injector.get(RouterLink));
        // fixture.detectChanges()


    })

    // Ensures both configured navigation links are rendered with expected href values.
    it('Should have 2 routes', () => {
        expect(routerLinks.length).withContext('should have 2 routerLinks').toBe(2);
        expect(routerLinks[0].href).toBe('/');
        expect(routerLinks[1].href).toBe('/about');
    });

    // Verifies router starts at the home route by default.
    it('Should have default route of home', () => {
        expect(router.url).toBe("/");
    });

    // Verifies clicking the about link triggers router navigation to /about.
    it('Should navigate to about when click on about link', fakeAsync(() => {
        const aboutLinkDebug = linkDes[1]
        aboutLinkDebug.triggerEventHandler('click', {button: 0});
        flush()
        expect(router.url).toBe("/about");

    }));
})
